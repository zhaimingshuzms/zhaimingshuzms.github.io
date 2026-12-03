"""Read the same public text and section anchors as visitors to the site."""

from pathlib import Path

from bs4 import BeautifulSoup


def public_profile(about: Path, url: str) -> dict:
    page = BeautifulSoup(about.read_text(encoding="utf-8"), "html.parser")
    main = page.find("main")
    if main is None:
        raise ValueError(f"{about}: expected the public profile inside <main>")
    # Read the biography, work and interests. Navigation and contact links are
    # not part of the author's self-description.
    for node in main.select("script, style, [hidden], [aria-hidden=true], .contact-panel"):
        node.decompose()
    lines = [" ".join(node.stripped_strings) for node in main.select("h1, h2, h3, p, li, .signal-strip > div")]
    intro = "\n".join(node.get_text(" ", strip=True) for node in main.select(".about-intro p"))
    return {"title": page.title.get_text(strip=True), "url": url, "intro": intro,
            "text": "\n".join(line for line in lines if line)}


def article_sections(body: str, title: str) -> list[dict]:
    page = BeautifulSoup(body, "html.parser")
    for node in page.select(".post-toc, script, style, [hidden]"):
        node.decompose()
    # Screen-readable MathML contains both typeset glyphs and a TeX annotation.
    # Keep a single formula with its grouping and symbols intact.
    for math in page.find_all("math"):
        tex = math.find("annotation", encoding="application/x-tex")
        if tex:
            delimiter = "$$" if math.get("display") == "block" else "$"
            math.replace_with(delimiter + tex.get_text().strip() + delimiter)
    for item in page.find_all("img", alt=True):
        item.replace_with(item["alt"])
    for line_break in page.find_all("br"):
        line_break.replace_with("\n")
    for row in page.find_all("tr"):
        for cell in row.find_all(["td", "th"], recursive=False)[1:]:
            cell.insert_before(" | ")
    for listing in page.find_all(["ol", "ul"]):
        start = int(listing.get("start", 1))
        for number, item in enumerate(listing.find_all("li", recursive=False), start):
            item.insert(0, f"{number}. " if listing.name == "ol" else "• ")

    sections = []
    heading, anchor, blocks = title, "", []
    for node in page.find_all(recursive=False):
        if node.name in {"h1", "h2", "h3", "h4", "h5", "h6"}:
            if blocks or anchor:
                sections.append({"title": heading, "anchor": anchor, "text": "\n\n".join(blocks)})
            heading, anchor, blocks = node.get_text().strip(), node.get("id", ""), []
        else:
            text = node.get_text().strip()
            if text:
                blocks.append(text)
    if blocks or anchor:
        sections.append({"title": heading, "anchor": anchor, "text": "\n\n".join(blocks)})
    return sections
