"""Generate the blog index and article pages into the supplied directory."""

import argparse
import re
import subprocess
from dataclasses import dataclass
from datetime import date
from pathlib import Path

import yaml
from jinja2 import Environment, FileSystemLoader, StrictUndefined, select_autoescape


SOURCE = Path(__file__).resolve().parent
TEMPLATES = SOURCE / "templates"


@dataclass
class Post:
    title: str
    date: date
    slug: str
    tags: list[str]
    summary: str
    body: str


def read_post(path: Path) -> Post:
    text = path.read_text(encoding="utf-8-sig")
    header, separator, body = text.removeprefix("---\n").partition("\n---\n")
    if not text.startswith("---\n") or not separator:
        raise ValueError(f"{path}: expected YAML front matter between --- lines")
    meta = yaml.safe_load(header)
    title = meta["title"].strip()
    slug = meta.get("slug", path.stem)
    if not title or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug):
        raise ValueError(f"{path}: expected a title and a lowercase URL slug")
    tags = meta.get("tags", [])
    if not isinstance(tags, list) or not all(isinstance(tag, str) for tag in tags):
        raise ValueError(f"{path}: tags must be a list of strings")

    # The page template already displays the title. Keep the Markdown standalone.
    first_line, _, rest = body.lstrip("\n").partition("\n")
    if first_line.rstrip() == "# " + title:
        body = rest

    return Post(title, date.fromisoformat(str(meta["date"])), slug, tags,
                meta.get("summary", "").strip(), body)


def article_html(post: Post) -> str:
    result = subprocess.run(
        ["pandoc", "--from=markdown-smart-raw_html-raw_tex", "--to=html5",
         "--mathml", "--wrap=none", "--toc", "--toc-depth=2",
         "--template", str(TEMPLATES / "body.html5"), "--metadata", "pagetitle=" + post.title],
        input=post.body, encoding="utf-8", stdout=subprocess.PIPE, check=True,
    )
    return result.stdout


def build(output: Path) -> None:
    templates = Environment(
        loader=FileSystemLoader(TEMPLATES), autoescape=select_autoescape(["html"]),
        undefined=StrictUndefined, keep_trailing_newline=True,
        trim_blocks=True, lstrip_blocks=True,
    )
    posts = [read_post(path) for path in sorted((SOURCE / "posts").glob("*.md"))]
    if len({post.slug for post in posts}) != len(posts):
        raise ValueError("Each post must have a unique slug")
    posts.sort(key=lambda post: post.date, reverse=True)

    index = templates.get_template("index.html")
    article = templates.get_template("post.html")
    pages = {Path("index.html"): index.render(posts=posts)}
    for post in posts:
        pages[Path(post.slug) / "index.html"] = article.render(post=post, body=article_html(post))
    for path, html in pages.items():
        target = output / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(html, encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    build(parser.parse_args().output)
