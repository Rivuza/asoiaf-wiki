"""Extract the chapter structure of A Dance with Dragons from the PDF in the local library.

Usage: python _build/extract-adwd.py
Reads _build/chapter-data.json, replaces its "5" entry, and writes it back.
Requires pdfplumber (installed in the local Python 3.10 environment).
"""
import json
import re
from pathlib import Path

import pdfplumber

HERE = Path(__file__).resolve().parent
DATA = HERE / "chapter-data.json"
PDF = Path(
    "A:/myebooks/content/George_RR_Martin-Ice_and_Fire_books_1-5/"
    "Martin_George_RR-Ice_and_Fire_5-A_Dance_with_Dragons/"
    "Martin, George RR - Ice and Fire 5 - A Dance with Dragons.pdf"
)

# Chapter headings in book order, with the point-of-view character each one belongs to.
# ADWD hides the POV behind chapter titles such as "Reek", "The Wayward Bride" or "The Dragontamer".
CHAPTERS = [
    ("PROLOGUE", "Prologue", "Prologue"),
    ("TYRION", "Tyrion", "Tyrion Lannister"),
    ("DAENERYS", "Daenerys", "Daenerys Targaryen"),
    ("JON", "Jon", "Jon Snow"),
    ("BRAN", "Bran", "Bran Stark"),
    ("TYRION", "Tyrion", "Tyrion Lannister"),
    ("THE MERCHANT'S MAN", "The Merchant's Man", "Quentyn Martell"),
    ("JON", "Jon", "Jon Snow"),
    ("TYRION", "Tyrion", "Tyrion Lannister"),
    ("DAVOS", "Davos", "Davos Seaworth"),
    ("JON", "Jon", "Jon Snow"),
    ("DAENERYS", "Daenerys", "Daenerys Targaryen"),
    ("REEK", "Reek", "Theon Greyjoy"),
    ("BRAN", "Bran", "Bran Stark"),
    ("TYRION", "Tyrion", "Tyrion Lannister"),
    ("DAVOS", "Davos", "Davos Seaworth"),
    ("DAENERYS", "Daenerys", "Daenerys Targaryen"),
    ("JON", "Jon", "Jon Snow"),
    ("TYRION", "Tyrion", "Tyrion Lannister"),
    ("DAVOS", "Davos", "Davos Seaworth"),
    ("REEK", "Reek", "Theon Greyjoy"),
    ("JON", "Jon", "Jon Snow"),
    ("TYRION", "Tyrion", "Tyrion Lannister"),
    ("DAENERYS", "Daenerys", "Daenerys Targaryen"),
    ("THE LOST LORD", "The Lost Lord", "Jon Connington"),
    ("THE WINDBLOWN", "The Windblown", "Quentyn Martell"),
    ("THE WAYWARD BRIDE", "The Wayward Bride", "Asha Greyjoy"),
    ("TYRION", "Tyrion", "Tyrion Lannister"),
    ("JON", "Jon", "Jon Snow"),
    ("DAVOS", "Davos", "Davos Seaworth"),
    ("DAENERYS", "Daenerys", "Daenerys Targaryen"),
    ("MELISANDRE", "Melisandre", "Melisandre"),
    ("REEK", "Reek", "Theon Greyjoy"),
    ("TYRION", "Tyrion", "Tyrion Lannister"),
    ("BRAN", "Bran", "Bran Stark"),
    ("JON", "Jon", "Jon Snow"),
    ("DAENERYS", "Daenerys", "Daenerys Targaryen"),
    ("THE PRINCE OF WINTERFELL", "The Prince of Winterfell", "Theon Greyjoy"),
    ("THE WATCHER", "The Watcher", "Areo Hotah"),
    ("JON", "Jon", "Jon Snow"),
    ("TYRION", "Tyrion", "Tyrion Lannister"),
    ("THE TURNCLOAK", "The Turncloak", "Theon Greyjoy"),
    ("THE KING'S PRIZE", "The King's Prize", "Asha Greyjoy"),
    ("DAENERYS", "Daenerys", "Daenerys Targaryen"),
    ("JON", "Jon", "Jon Snow"),
    ("THE BLIND GIRL", "The Blind Girl", "Arya Stark"),
    ("A GHOST IN WINTERFELL", "A Ghost in Winterfell", "Theon Greyjoy"),
    ("TYRION", "Tyrion", "Tyrion Lannister"),
    ("JAIME", "Jaime", "Jaime Lannister"),
    ("JON", "Jon", "Jon Snow"),
    ("DAENERYS", "Daenerys", "Daenerys Targaryen"),
    ("THEON", "Theon", "Theon Greyjoy"),
    ("DAENERYS", "Daenerys", "Daenerys Targaryen"),
    ("JON", "Jon", "Jon Snow"),
    ("CERSEI", "Cersei", "Cersei Lannister"),
    ("THE QUEENSGUARD", "The Queensguard", "Barristan Selmy"),
    ("THE IRON SUITOR", "The Iron Suitor", "Victarion Greyjoy"),
    ("TYRION", "Tyrion", "Tyrion Lannister"),
    ("JON", "Jon", "Jon Snow"),
    ("THE DISCARDED KNIGHT", "The Discarded Knight", "Barristan Selmy"),
    ("THE SPURNED SUITOR", "The Spurned Suitor", "Quentyn Martell"),
    ("THE GRIFFIN REBORN", "The Griffin Reborn", "Jon Connington"),
    ("THE SACRIFICE", "The Sacrifice", "Asha Greyjoy"),
    ("VICTARION", "Victarion", "Victarion Greyjoy"),
    ("THE UGLY LITTLE GIRL", "The Ugly Little Girl", "Arya Stark"),
    ("CERSEI", "Cersei", "Cersei Lannister"),
    ("TYRION", "Tyrion", "Tyrion Lannister"),
    ("THE KINGBREAKER", "The Kingbreaker", "Barristan Selmy"),
    ("THE DRAGONTAMER", "The Dragontamer", "Quentyn Martell"),
    ("JON", "Jon", "Jon Snow"),
    ("THE QUEEN'S HAND", "The Queen's Hand", "Barristan Selmy"),
    ("DAENERYS", "Daenerys", "Daenerys Targaryen"),
    ("EPILOGUE", "Epilogue", "Epilogue"),
]


def norm_heading(s):
    s = s.replace("\u2019", "'").replace("\u2018", "'").replace("\u201c", '"').replace("\u201d", '"')
    return re.sub(r"\s+", " ", s.strip()).upper()


def read_pages(pdf):
    pages = []
    for page in pdf.pages:
        pages.append(page.extract_text(x_tolerance=2, y_tolerance=3) or "")
    return pages


def page_lines(pages, page_no):
    return [line.strip() for line in pages[page_no - 1].split("\n") if line.strip()]


def locate_chapters(pages):
    """Every ADWD chapter heading sits at the top of its first page."""
    starts = []
    page = 13  # first chapter page; pages 1-12 are cover, contents, chronology and blanks
    for expected, _, _ in CHAPTERS:
        while page <= len(pages) and (not page_lines(pages, page) or norm_heading(page_lines(pages, page)[0]) != norm_heading(expected)):
            page += 1
        if page > len(pages):
            raise SystemExit(f"Could not find chapter heading {expected!r} after page {starts[-1][0] if starts else 12}")
        starts.append((page, expected))
        page += 1
    return starts


def chapter_text(pages, start, end):
    lines = []
    for page_no in range(start, end + 1):
        lines.extend(page_lines(pages, page_no))
    lines = lines[1:]  # drop the chapter heading
    out = ""
    prev = ""
    for line in lines:
        if not out:
            out = line
        elif len(prev) == 1 and prev.isalpha() and prev.isupper() and line[:1].islower():
            out += line  # drop cap: "T" + "he night ..."
        elif prev.endswith("-") and not prev.endswith("--"):
            out = out[:-1] + line  # dehyphenate a word broken across lines
        else:
            out += " " + line
        prev = line
    return out


def count_words(text):
    return sum(1 for token in text.split() if re.search(r"[A-Za-z0-9]", token))


def extract():
    with pdfplumber.open(PDF) as pdf:
        pages = read_pages(pdf)
    starts = locate_chapters(pages)
    appendix = next((p for p in range(starts[-1][0] + 1, len(pages) + 1) if page_lines(pages, p) and norm_heading(page_lines(pages, p)[0]) == "WESTEROS"), len(pages) + 1)

    entries = []
    numbered = 0
    for i, ((start, _), (_, title, pov)) in enumerate(zip(starts, CHAPTERS)):
        end = starts[i + 1][0] - 1 if i + 1 < len(starts) else appendix - 1
        words = count_words(chapter_text(pages, start, end))
        if title == "Prologue":
            num_label = "P"
        elif title == "Epilogue":
            num_label = "E"
        else:
            numbered += 1
            num_label = str(numbered)
        entries.append({
            "page": start,
            "title": title,
            "pov": pov,
            "numLabel": num_label,
            "words": words,
        })
    if numbered != 71:
        raise SystemExit(f"Expected 71 numbered chapters, got {numbered}")
    return entries


def main():
    entries = extract()
    data = json.loads(DATA.read_text(encoding="utf-8"))
    data["5"] = entries
    DATA.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

    total = sum(e["words"] for e in entries)
    povs = sorted({e["pov"] for e in entries})
    print(f"Book 5: {len(entries)} entries; {len(povs)} POVs; {total:,} words")
    for e in entries:
        print(f"  {e['numLabel']:>2}  p{e['page']:>3}  {e['title']:<24} {e['pov']:<20} {e['words']:>5}")
    print("Wrote", DATA)


if __name__ == "__main__":
    main()
