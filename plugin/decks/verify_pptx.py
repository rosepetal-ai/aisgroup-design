"""Compare actual text baselines in the exported PDF and a native PPTX-to-PDF render.

Usage: python3 decks/verify_pptx.py source.pdf libreoffice.pdf report.json
This reads rendered PDFs, not font bounding-box ascenders (which change with subsetting).
"""
import collections
import ctypes
import json
import math
import re
import sys
import unicodedata
from pathlib import Path
import pypdfium2 as pdfium
import pypdfium2.raw as pdfium_c


def normalize(text):
    return re.sub(r'\s+', ' ', unicodedata.normalize('NFKC', text)).strip()


GAP = .8  # in font sizes: a wider gap between two characters starts a new run


def chars(page):
    """Each character PDFium reads on the page: its text, baseline origin (y down), right edge, font and colour."""
    height = page.get_height()
    textpage = page.get_textpage()
    x, y = ctypes.c_double(), ctypes.c_double()
    matrix = pdfium_c.FS_MATRIX()
    flags = ctypes.c_int()
    name = ctypes.create_string_buffer(256)
    left, right, bottom, top = (ctypes.c_double() for _ in range(4))
    rgba = [ctypes.c_uint() for _ in range(4)]
    try:
        for i in range(textpage.count_chars()):
            code = pdfium_c.FPDFText_GetUnicode(textpage, i)
            if code in (0, 0xFFFE, 0xFFFF):
                continue
            text = chr(code)
            if pdfium_c.FPDFText_IsGenerated(textpage, i) == 1 or text in '\r\n':
                yield dict(text=text if text == ' ' else '\n', generated=True)
                continue
            pdfium_c.FPDFText_GetCharOrigin(textpage, i, x, y)
            # The font size alone ignores the page scale: Chromium writes 1 pt text under a scaling matrix.
            size = pdfium_c.FPDFText_GetFontSize(textpage, i)
            if pdfium_c.FPDFText_GetMatrix(textpage, i, matrix):
                size *= math.hypot(matrix.c, matrix.d)
            pdfium_c.FPDFText_GetFontInfo(textpage, i, name, len(name), flags)
            pdfium_c.FPDFText_GetCharBox(textpage, i, left, right, bottom, top)
            pdfium_c.FPDFText_GetFillColor(textpage, i, *rgba)
            yield dict(text=text, generated=False, x=x.value, y=height - y.value, end=max(right.value, x.value),
                       size=size, font=(name.value, tuple(c.value for c in rgba)))
    finally:
        textpage.close()


def spans(page):
    """Runs of characters on one baseline in one font, size and colour, as positioned text.

    A run ends at a line break, at a change of font or baseline, and at a gap wider than a word space
    (a table cell or a column), so both PDFs split the same way.
    """
    scale = 1920 / page.get_width()
    runs, run = [], None
    for c in chars(page):
        if c['generated']:
            if run and c['text'] == ' ':
                run['text'] += ' '
            else:
                run = None
            continue
        if not (run and run['font'] == c['font'] and abs(run['size'] - c['size']) < .01 and abs(run['y'] - c['y']) < .01
                and -GAP * c['size'] < c['x'] - run['end'] < GAP * c['size']):
            run = dict(text='', x=c['x'], y=c['y'], size=c['size'], font=c['font'])
            runs.append(run)
        run['text'] += c['text']
        run['end'] = c['end']
    return [dict(text=normalize(r['text']), x=r['x'] * scale, y=r['y'] * scale, size=round(r['size'] * scale, 1))
            for r in runs if normalize(r['text'])]


def page_text(page):
    textpage = page.get_textpage()
    try:
        return textpage.get_text_bounded()
    finally:
        textpage.close()


def compare(source, native):
    result = {'tolerance_px': 2, 'slides': [], 'failures': []}
    a, b = pdfium.PdfDocument(source), pdfium.PdfDocument(native)
    try:
        if len(a) != len(b):
            result['failures'].append('Page count differs')
        for n in range(1, min(len(a), len(b)) + 1):
            pa, pb = a[n - 1], b[n - 1]
            left, right = spans(pa), spans(pb)
            measured, unmatched = [], []
            for s in left:
                matches = [t for t in right if t['text'] == s['text'] and abs(t['size'] - s['size']) < .1
                           and abs(t['x'] - s['x']) < 8 and abs(t['y'] - s['y']) < 70]
                if not matches:
                    unmatched.append(s)
                    continue
                t = min(matches, key=lambda t: abs(t['y'] - s['y']))
                delta = t['y'] - s['y']
                measured.append(dict(text=s['text'], font_size_px=s['size'], pdf_baseline=s['y'], pptx_baseline=t['y'], delta_px=delta))
                if abs(delta) > 2:
                    result['failures'].append(f"slide {n}: baseline delta {delta:.2f}px: {s['text'][:60]}")
            # A run can split at a font/weight change. Preserve the complete visible text
            # separately instead of accepting missing content as an unmatched run.
            # PDF engines paint SVG numerals and fallback hyphens in different object order.
            # Compare complete word/punctuation inventories, while exact positioned runs
            # above provide the reading-order and baseline evidence.
            text_a = collections.Counter(re.findall(r'\w+|[^\w\s]', normalize(page_text(pa))))
            text_b = collections.Counter(re.findall(r'\w+|[^\w\s]', normalize(page_text(pb))))
            if text_a != text_b:
                result['failures'].append(f'slide {n}: extracted visible text differs')
            if left and len(measured) / len(left) < .8:
                result['failures'].append(f'slide {n}: insufficient baseline pairing ({len(measured)}/{len(left)})')
            result['slides'].append(dict(slide=n, measured=measured, unmatched=unmatched))
            pa.close()
            pb.close()
    finally:
        a.close()
        b.close()
    result['status'] = 'pass' if not result['failures'] else 'fail'
    return result


if __name__ == '__main__':
    report = compare(sys.argv[1], sys.argv[2])
    Path(sys.argv[3]).write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    count = sum(len(s['measured']) for s in report['slides'])
    print(f"Native PPTX: {report['status']}; {count} baselines, {len(report['failures'])} failures")
    print('\n'.join(report['failures'][:20]))
    raise SystemExit(0 if report['status'] == 'pass' else 1)
