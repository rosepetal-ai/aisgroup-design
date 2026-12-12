#!/usr/bin/env python3
"""Print boxes for the card PDFs: the page is trim + 3 mm bleed; set TrimBox and BleedBox so a printer sees the trim."""
import sys
from pathlib import Path
import pypdfium2 as pdfium
K = Path(__file__).resolve().parents[1]
MM = 72 / 25.4
for f in sys.argv[1:] or ['business-cards/laura-martin.pdf', 'business-cards/marc-puig.pdf']:
    p = K / f
    d = pdfium.PdfDocument(p)
    for pg in d:
        left, bottom, right, top = pg.get_mediabox()
        pg.set_bleedbox(left, bottom, right, top)
        pg.set_trimbox(left + 3 * MM, bottom + 3 * MM, right - 3 * MM, top - 3 * MM)
        pg.close()
    d.save(str(p) + '.tmp')
    d.close()
    Path(str(p) + '.tmp').replace(p)
    print(f, 'trim 85 x 55 mm, bleed 3 mm')
