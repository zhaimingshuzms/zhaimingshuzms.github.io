"""Generate the blog project directory, article lists and article pages."""

import argparse
import json
import re
import subprocess
from dataclasses import dataclass, field
from datetime import date
from html import escape
from pathlib import Path
from urllib.parse import urlsplit

import yaml
from jinja2 import Environment, FileSystemLoader, StrictUndefined, select_autoescape
from pypinyin import lazy_pinyin

from knowledge import article_sections, public_profile


SOURCE = Path(__file__).resolve().parent
TEMPLATES = SOURCE / "templates"
SLUG = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")
DEFAULT_PROJECT = "uncategorized"


@dataclass
class Post:
    title: str
    date: date
    slug: str
    tags: list[str]
    summary: str
    body: str
    project: str = DEFAULT_PROJECT
    epigraph: str = ""


@dataclass
class Project:
    slug: str
    name: str
    posts: list[Post] = field(default_factory=list)
    epigraph: str = ""

    @property
    def url(self) -> str:
        return f"/blog/projects/{self.slug}/"


def name_key(name: str) -> list[str | int]:
    spelling = " ".join(lazy_pinyin(name.casefold()))
    return [int(part) if part.isdecimal() else part for part in re.split(r"(\d+)", spelling)]


def publication_key(post: Post) -> tuple[date, int]:
    # Break same-day ties by chapter number, leaving an unnumbered preface first.
    chapter = re.match(r"^(\d+)\s*·", post.title)
    return post.date, int(chapter[1]) if chapter else 0


def read_post(path: Path) -> Post:
    text = path.read_text(encoding="utf-8-sig")
    header, separator, body = text.removeprefix("---\n").partition("\n---\n")
    if not text.startswith("---\n") or not separator:
        raise ValueError(f"{path}: expected YAML front matter between --- lines")
    meta = yaml.safe_load(header)
    title = meta["title"].strip()
    slug = meta.get("slug", path.stem)
    if not title or not isinstance(slug, str) or not SLUG.fullmatch(slug):
        raise ValueError(f"{path}: expected a title and a lowercase URL slug")
    project = meta.get("project")
    if project is not None and not isinstance(project, str):
        raise ValueError(f"{path}: project must be a project slug from projects.yml")
    # Keep drafts written with the original category key in 拾遗.
    if project and project.strip() == "marginalia":
        project = "gleanings"
    tags = meta.get("tags", [])
    if not isinstance(tags, list) or not all(isinstance(tag, str) for tag in tags):
        raise ValueError(f"{path}: tags must be a list of strings")
    epigraph = meta.get("epigraph", "")
    if not isinstance(epigraph, str):
        raise ValueError(f"{path}: epigraph must be a string")

    # The page template already displays the title. Keep the Markdown standalone.
    first_line, _, rest = body.lstrip("\n").partition("\n")
    if first_line.rstrip() == "# " + title:
        body = rest

    return Post(title, date.fromisoformat(str(meta["date"])), slug, tags,
                meta.get("summary", "").strip(), body, (project or "").strip() or DEFAULT_PROJECT,
                epigraph=epigraph.strip())


def group_projects(posts: list[Post]) -> list[Project]:
    path = SOURCE / "projects.yml"
    definitions = yaml.safe_load(path.read_text(encoding="utf-8"))
    if definitions is None:
        definitions = {}
    if not isinstance(definitions, dict):
        raise ValueError(f"{path}: expected a mapping of project slugs to names or settings")
    projects = {}
    for slug, definition in definitions.items():
        if not isinstance(slug, str) or not SLUG.fullmatch(slug):
            raise ValueError(f"{path}: invalid project slug {slug!r}")
        name, epigraph = definition, ""
        if isinstance(definition, dict):
            name = definition.get("name")
            epigraph = definition.get("epigraph", "")
        if not isinstance(name, str) or not name.strip():
            raise ValueError(f"{path}: expected a project name for {slug!r}")
        if not isinstance(epigraph, str):
            raise ValueError(f"{path}: epigraph for {slug!r} must be a string")
        projects[slug] = Project(slug, name.strip(), epigraph=epigraph.strip())
    projects.setdefault(DEFAULT_PROJECT, Project(DEFAULT_PROJECT, "未分类"))
    for post in posts:
        if post.project not in projects:
            raise ValueError(f"{post.slug}: project {post.project!r} is missing from {path.name}")
        projects[post.project].posts.append(post)
    return sorted((project for project in projects.values() if project.posts),
                  key=lambda project: (project.slug == DEFAULT_PROJECT, name_key(project.name)))


def article_html(post: Post) -> str:
    # Pandoc inserts template variables as raw HTML. Keep the author's epigraph plain text.
    epigraph = ["--variable", "epigraph=" + escape(post.epigraph)] if post.epigraph else []
    result = subprocess.run(
        ["pandoc", "--from=markdown-smart-raw_html-raw_tex", "--to=html5",
         "--mathml", "--wrap=none", "--toc", "--toc-depth=2",
         "--template", str(TEMPLATES / "body.html5"), "--metadata", "pagetitle=" + post.title,
         *epigraph],
        input=post.body, encoding="utf-8", stdout=subprocess.PIPE, check=True,
    )
    return result.stdout


def publisher_origin() -> str:
    settings = SOURCE / "annotation-settings.json"
    if not settings.exists():
        return ""
    value = json.loads(settings.read_text(encoding="utf-8")).get("publish_origin", "")
    if not isinstance(value, str):
        raise ValueError(f"{settings}: publish_origin must be a string")
    if value:
        parsed = urlsplit(value)
        if (parsed.scheme != "https" or not parsed.hostname or parsed.username is not None
                or parsed.password is not None or parsed.path not in ("", "/")
                or parsed.query or parsed.fragment):
            raise ValueError(f"{settings}: publish_origin must be an HTTPS origin")
    return value.rstrip("/")


def annotation_data(slug: str, origin: str) -> dict:
    path = SOURCE / "annotations" / f"{slug}.json"
    notes = []
    if path.exists():
        payload = json.loads(path.read_text(encoding="utf-8"))
        if not isinstance(payload, dict) or payload.get("version") != 1 or not isinstance(payload.get("notes"), list):
            raise ValueError(f"{path}: expected a version 1 annotation collection")
        notes = payload["notes"]
    seen = set()
    for note in notes:
        if not isinstance(note, dict) or not isinstance(note.get("anchor"), dict):
            raise ValueError(f"{path}: expected an annotation with an anchor")
        anchor = note["anchor"]
        note_id = note.get("id")
        if (not isinstance(note_id, str) or not re.fullmatch(
                r"[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}",
                note_id, re.IGNORECASE) or note_id.lower() in seen):
            raise ValueError(f"{path}: invalid or duplicate annotation ID")
        note["id"] = note_id.lower()
        seen.add(note["id"])
        for item, key, limit in ((note, "body", 8000), (anchor, "quote", 8000),
                                 (anchor, "prefix", 256), (anchor, "suffix", 256)):
            value = item.get(key)
            if (not isinstance(value, str) or len(value.encode("utf-16-le")) > limit * 2
                    or (key in ("body", "quote") and not value.strip())):
                raise ValueError(f"{path}: invalid {key} in annotation {note_id}")
        if (anchor.get("kind") not in ("text", "math") or not isinstance(anchor.get("block"), str)
                or not re.fullmatch(r"b-[A-Za-z0-9_-]{1,254}", anchor["block"])
                or type(anchor.get("start")) is not int or not 0 <= anchor["start"] <= 2**53 - 1):
            raise ValueError(f"{path}: invalid anchor in annotation {note_id}")
    return {"version": 1, "slug": slug, "publishOrigin": origin, "notes": notes}


def build(output: Path) -> None:
    templates = Environment(
        loader=FileSystemLoader(TEMPLATES), autoescape=select_autoescape(["html"]),
        undefined=StrictUndefined, keep_trailing_newline=True,
        trim_blocks=True, lstrip_blocks=True,
    )
    posts = [read_post(path) for path in sorted((SOURCE / "posts").glob("*.md"))]
    if len({post.slug for post in posts}) != len(posts):
        raise ValueError("Each post must have a unique slug")
    posts.sort(key=publication_key, reverse=True)

    index = templates.get_template("index.html")
    listing = templates.get_template("project.html")
    article = templates.get_template("post.html")
    origin = publisher_origin()
    projects = group_projects(posts)
    pages = {Path("index.html"): index.render(projects=projects)}
    profile = public_profile(SOURCE.parent / "zh/about/index.html", "/zh/about/")
    profile["en"] = public_profile(SOURCE.parent / "about/index.html", "/about/")
    catalog = {"profile": profile, "projects": []}
    search_index = []
    for project in projects:
        if project.slug not in {"gleanings", "essays"}:
            search_index.append({"title": project.name, "category": f"专题 · {len(project.posts)} 篇",
                                 "url": f"/blog/#projects/{project.slug}"})
        orders = [
            ("", "最新在前", project.posts),
            ("oldest/", "最早在前", sorted(project.posts, key=publication_key)),
            ("by-title/", "按名称", sorted(project.posts, key=lambda post: name_key(post.title))),
        ]
        for suffix, label, ordered_posts in orders:
            pages[Path("projects", project.slug, suffix, "index.html")] = listing.render(
                project=project, posts=ordered_posts, orders=orders, current_order=label)
        entries = []
        for post in project.posts:
            body = article_html(post)
            pages[Path(post.slug) / "index.html"] = article.render(
                project=project, post=post, body=body, annotations=annotation_data(post.slug, origin))
            entry = {"slug": post.slug, "title": post.title, "url": f"/blog/{post.slug}/",
                     "date": post.date.isoformat()}
            entries.append(entry)
            document = {**entry, "sections": article_sections(body, post.title)}
            # Load the search index only when a reader opens search. Index public text only.
            sections = (part["title"] + " " + part["text"] for part in document["sections"])
            search_index.append({**entry, "category": project.name,
                                 "text": " ".join([post.summary, *post.tags, *sections])})
            path = Path("xiaoshu", "posts", f"{post.slug}.json")
            pages[path] = json.dumps(document, ensure_ascii=False, indent=2) + "\n"
        catalog["projects"].append({"slug": project.slug, "name": project.name,
                                    "url": project.url, "posts": entries})
    pages[Path("search.json")] = json.dumps(search_index, ensure_ascii=False, separators=(",", ":")) + "\n"
    pages[Path("xiaoshu", "catalog.json")] = json.dumps(catalog, ensure_ascii=False, indent=2) + "\n"
    # Keep old article links working without listing merged posts in the catalog.
    for redirect in (SOURCE / "redirects").glob("*.html"):
        pages.setdefault(Path(redirect.stem, "index.html"), redirect.read_text(encoding="utf-8"))
    for path, content in pages.items():
        target = output / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(content, encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    build(parser.parse_args().output)
