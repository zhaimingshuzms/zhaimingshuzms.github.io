"""第七页练习。用 Python 3 运行 page7.py run_2.csv，在原表旁新建 run_2.svg。"""
import csv
from pathlib import Path
import re
import sys


def read_scores(source):
    if (source.suffix.lower() != ".csv" or source.is_symlink()
            or not source.is_file() or source.stat().st_size > 65536):
        raise ValueError("只接受练习目录中不超过 64 KiB 的普通 CSV 文件。")
    with source.open(encoding="utf-8-sig", newline="") as stream:
        rows = csv.reader(stream, strict=True)
        if next(rows, None) != ["group", "score"]:
            raise ValueError("表头应为 group,score。")
        scores = {}
        for row in rows:
            if not row:
                continue
            if len(row) != 2 or row[0] not in ("A", "B") or row[0] in scores:
                raise ValueError("A、B 两组各需一行，不能重复。")
            number = row[1].strip()
            if not re.fullmatch(r"[0-9]{1,3}", number) or int(number) > 100:
                raise ValueError("练习分数应为 0 到 100 的整数。")
            scores[row[0]] = int(number)
    if len(scores) != 2:
        raise ValueError("请补齐 A、B 两组的分数。")
    return scores["A"], scores["B"]


def draw(a, b):
    lines = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="720" height="480" viewBox="0 0 720 480"',
        ' role="img" font-family="Segoe UI, Microsoft YaHei, sans-serif" fill="#172a43">',
        f'<title>A 组 {a} 分，B 组 {b} 分</title>',
        '<rect width="720" height="480" fill="white"/>',
    ]
    for tick in (0, 25, 50, 75, 100):
        y = 410 - 3.4 * tick
        color = "#dce4ee" if tick else "#8093a9"
        lines.append(f'<path d="M90 {y:g}H677" stroke="{color}" stroke-width="2"/>')
        lines.append(f'<text x="72" y="{y+7:g}" text-anchor="end" font-size="21">{tick}</text>')
    for name, x, score, color in (("A", 250, a, "#345da8"), ("B", 514, b, "#117b76")):
        h = 3.4 * score
        lines.append(f'<rect x="{x-70}" y="{410-h:g}" width="140" height="{h:g}" fill="{color}"/>')
        lines.append(f'<text x="{x}" y="{396-h:g}" text-anchor="middle" font-size="32" font-weight="700">{score}</text>')
        lines.append(f'<text x="{x}" y="451" text-anchor="middle" font-size="26">{name} 组</text>')
    return "\n".join(lines + ["</svg>", ""])


def main():
    if len(sys.argv) != 2 or not re.fullmatch(r"[A-Za-z0-9_][A-Za-z0-9_-]*\.[Cc][Ss][Vv]", sys.argv[1]):
        raise ValueError("请指定一份同目录的表格，如 run_2.csv。文件名只用英文字母、数字、下划线和连字符。")
    source = Path(__file__).resolve().parent / sys.argv[1]
    a, b = read_scores(source)
    target = source.with_suffix(".svg")
    with target.open("x", encoding="utf-8") as stream:
        stream.write(draw(a, b))
    print(f"{source.name} -> {target.name} | A={a} B={b}")


if __name__ == "__main__":
    try:
        main()
    except FileExistsError:
        sys.exit("同名 SVG 已存在，未覆盖。")
    except (ValueError, OSError, csv.Error) as error:
        sys.exit(str(error))
