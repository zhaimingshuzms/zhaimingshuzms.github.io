export const SITE = "https://zhaimingshuzms.github.io";
const DATA = SITE + "/blog/xiaoshu/";
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

async function readPublished(path, fetchFile) {
  const response = await fetchFile(DATA + path, {
    redirect: "manual",
    cf: { cacheEverything: true, cacheTtlByStatus: { "200-299": 120, "400-599": 0 } },
  });
  if (!response.ok) throw Object.assign(new Error("Published content unavailable"), { status: response.status });
  return response.json();
}

function terms(text) {
  const words = text.toLowerCase().match(/[\p{Script=Han}]+|[\p{L}\d]+/gu) || [];
  const result = new Set();
  for (const word of words) {
    if (/^\p{Script=Han}/u.test(word) && word.length > 1) {
      for (let i = 1; i < word.length; i++) result.add(word.slice(i - 1, i + 1));
    } else {
      result.add(word);
    }
    if (result.size > 180) break;
  }
  return [...result].slice(0, 180);
}

function relevance(text, tokens) {
  const lower = text.toLowerCase();
  return tokens.reduce((score, term) => score + Number(lower.includes(term)), 0);
}

function normalizePage(page) {
  return page.replace(/\/index\.html$/, "/").replace(/\/?$/, "/");
}

function normalizeQuote(text) {
  return text.replace(/\s/g, "").replaceAll("$$", "$");
}

// Overlap windows so a selected sentence or a displayed equation can span a cut.
function bestPassage(section, query, selection, historyTerms, isCurrent) {
  const headingScore = relevance(section.title, query) * 3;
  const exact = Boolean(isCurrent && selection && normalizeQuote(section.title + "\n" + section.text).includes(selection));
  let best = null;
  for (let offset = 0; offset < section.text.length; offset += 800) {
    const snippet = section.text.slice(offset, offset + 1200);
    const selected = exact && normalizeQuote(snippet).includes(selection.slice(0, 120));
    const score = (selected ? 1000 : 0) + headingScore + relevance(snippet, query)
      + 0.2 * relevance(snippet, historyTerms) + (isCurrent ? 2 : 0);
    if (!best || score > best.score) best = { score, text: snippet, exact };
    if (offset + 1200 >= section.text.length) break;
  }
  return best;
}

export async function collectSources(input, fetchFile = fetch) {
  const catalog = await readPublished("catalog.json", fetchFile);
  const path = normalizePage(input.page);
  const recent = input.history.slice(-2).map(item => item.content).join(" ");
  const query = terms(input.question + " " + input.selection.slice(0, 200));
  const historyTerms = terms(recent);
  const projects = catalog.projects.filter(project => SLUG.test(project.slug));
  const posts = projects.flatMap(project => project.posts.filter(post => SLUG.test(post.slug)).map(post => {
    const url = "/blog/" + post.slug + "/";
    const isCurrent = path === url;
    const projectUrl = "/blog/projects/" + project.slug + "/";
    const score = (isCurrent ? 1000 : 0) + relevance(post.title, query) * 4
      + relevance(project.name, query) + relevance(post.title, historyTerms) * 0.25
      + (path.startsWith(projectUrl) ? 1 : 0) + (recent.includes(url) ? 4 : 0);
    return { slug: post.slug, title: post.title, url, date: post.date, project: project.name, score, isCurrent };
  })).sort((a, b) => b.score - a.score || String(b.date).localeCompare(String(a.date)));

  const sources = [
    { title: catalog.profile.title, url: "/about/", text: catalog.profile.text.slice(0, 2800) },
    { title: "博客项目目录", url: "/blog/", text: projects.map(project =>
      project.name + "（" + project.posts.length + " 篇）").join("、").slice(0, 1200) },
  ];
  for (const project of projects.slice(0, 16)) {
    sources.push({ title: project.name, url: "/blog/projects/" + project.slug + "/",
      text: project.posts.length + " 篇文章。" + project.posts.slice(0, 8).map(post => post.title).join("、").slice(0, 250) });
  }
  // Keep titles and links usable even if the model only needs the directory.
  for (const post of posts.slice(0, 20)) {
    sources.push({ title: post.title, url: post.url, text: [post.project, post.date, "文章目录项"].join(" · ") });
  }

  const selection = normalizeQuote(input.selection);
  const directoryQuestion = /有哪些项目|哪些项目|有什么项目|博客目录|文章目录|项目目录|最近(更新|写了)|列出.*(文章|项目)/i;
  const profileQuestion = /明舒.*(是谁|哪里人|家乡|毕业|学校|读书|研究什么|研究方向|研究兴趣|教育背景)|介绍.{0,3}(翟?明舒|作者)|作者.*(是谁|哪里人)|who is (mingshu|the author)/i;
  if (!selection && (directoryQuestion.test(input.question) || profileQuestion.test(input.question))) {
    const reference = profileQuestion.test(input.question) ? sources[0] : sources[1];
    reference.fallback = Boolean(reference.text.trim());
    return sources;
  }
  const currentPost = posts.find(post => post.isCurrent);
  const asksAcrossPosts = /其他|其它|别的|另一篇|上一篇|上篇|下一篇|下篇|前一篇|后续文章|哪篇|哪些文章|全站|across|another|next article/i.test(input.question);
  const candidates = currentPost && selection && !asksAcrossPosts ? [currentPost] : posts.slice(0, 4);
  const groups = await Promise.all(candidates.map(async post => {
    let document;
    try {
      document = await readPublished("posts/" + post.slug + ".json", fetchFile);
    } catch (error) {
      if (post.isCurrent) throw error;
      return [];
    }
    return document.sections.map(section => {
      const passage = bestPassage(section, query, selection, historyTerms, post.isCurrent);
      if (!passage) return null;
      const title = section.title && section.title !== post.title ? post.title + " · " + section.title : post.title;
      const url = post.url + (section.anchor ? "#" + encodeURIComponent(section.anchor) : "");
      return { ...passage, title, url };
    }).filter(Boolean);
  }));
  const ranked = groups.flat().filter(item => item.score > 0)
    .sort((a, b) => Number(b.exact) - Number(a.exact) || b.score - a.score);
  // A short repeated phrase proves no particular section was the one selected.
  const exactMatches = ranked.filter(item => item.exact);
  if (exactMatches.length > 1) {
    const article = sources.find(source => source.url === currentPost.url);
    if (article) article.selected = true;
  }
  for (const passage of ranked.slice(0, 5)) {
    const { title, url, text } = passage;
    sources.push({ title, url, text, selected: exactMatches.length === 1 && passage === exactMatches[0] });
  }
  return sources;
}
