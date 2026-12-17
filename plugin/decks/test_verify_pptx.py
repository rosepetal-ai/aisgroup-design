"""Compare the released kit with an independent Impress render using the deck's Inter fonts."""
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

import pypdfium2 as pdfium
from pptx import Presentation
from pptx.util import Inches, Pt

from verify_pptx import compare, extract


ROOT = Path(__file__).resolve().parents[2]
KIT = ROOT / 'guide/public/kit/files'
KIT_SLIDES = {'automotive': 24, 'beverage': 30, 'biscuits': 26, 'canning': 27, 'corporate-2026': 61, 'wine': 14}


class ReadingTests(unittest.TestCase):
    def test_change_in_weight_does_not_create_or_hide_a_space(self):
        page = Mock()
        page.get_width.return_value = 1920
        glyphs = [dict(text=c, x=i * 10, end=(i + 1) * 10, y=50, font='regular', size=16)
                  for i, c in enumerate('AIS')]
        glyphs[0]['font'] = 'bold'
        with patch('verify_pptx.chars', return_value=glyphs):
            runs, words = extract(page)
            self.assertEqual([r['text'] for r in runs], ['A', 'IS'])
            self.assertEqual(words, {'AIS': 1})
            glyphs.insert(1, dict(text=' '))
            self.assertEqual(extract(page)[1], {'A': 1, 'IS': 1})


def sample(path, number='30 000', offset=0):
    """Keep enough unchanged lines to pass the pairing threshold even if the number changes."""
    deck = Presentation()
    slide = deck.slides.add_slide(deck.slide_layouts[6])
    for i, label in enumerate([number, 'Apples', 'Pears', 'Peaches', 'Plums', 'Grapes']):
        box = slide.shapes.add_textbox(Inches(1), Inches(i + 1) + (Pt(offset) if i == 0 else 0),
                                       Inches(6), Inches(.6))
        box.text = label
    deck.save(path)


class DeckChecks(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        work = tempfile.TemporaryDirectory()
        cls.addClassCleanup(work.cleanup)
        cls.out = Path(work.name)
        sample(cls.out / 'reference.pptx')
        sample(cls.out / 'changed.pptx', number='30 100')
        sample(cls.out / 'shifted.pptx', offset=4)
        cls.decks = [KIT / f'presentation-{name}.pptx' for name in KIT_SLIDES]
        subprocess.run(['libreoffice', '-env:UserInstallation=' + (cls.out / 'profile').as_uri(),
                        '--headless', '--convert-to', 'pdf', '--outdir', cls.out,
                        *cls.decks, *cls.out.glob('*.pptx')], check=True, timeout=180)

    def test_kit_presentations(self):
        for deck, count in zip(self.decks, KIT_SLIDES.values()):
            with self.subTest(deck=deck.stem):
                source = deck.with_suffix('.pdf')
                report = compare(source, self.out / source.name)
                self.assertFalse(report['failures'], report['failures'][:5])
                self.assertEqual(len(report['slides']), count)
                self.assertTrue(all(s['measured'] for s in report['slides']))

    def test_changed_number_fails_even_with_enough_pairs(self):
        report = compare(self.out / 'reference.pdf', self.out / 'changed.pdf')
        self.assertEqual(report['failures'], ['slide 1: extracted visible text differs'])

    def test_shifted_baseline_fails(self):
        report = compare(self.out / 'reference.pdf', self.out / 'shifted.pdf')
        self.assertEqual(report['tolerance_px'], 2)
        self.assertTrue(any('baseline delta' in f for f in report['failures']))


class PrintChecks(unittest.TestCase):
    def test_bleed_and_trim_on_both_sides(self):
        mm = 72 / 25.4
        with tempfile.TemporaryDirectory() as work:
            path = Path(work) / 'card.pdf'
            with pdfium.PdfDocument.new() as doc:
                for _ in range(2):
                    doc.new_page(91 * mm, 61 * mm).close()
                doc.save(path)
            subprocess.run([sys.executable, ROOT / 'plugin/stationery/pdfboxes.py', path], check=True)
            with pdfium.PdfDocument(path) as doc:
                self.assertEqual(len(doc), 2)
                for page in doc:
                    self.assertEqual(page.get_bleedbox(), page.get_mediabox())
                    for actual, expected in zip(page.get_trimbox(), [3, 3, 88, 58]):
                        self.assertAlmostEqual(actual / mm, expected, places=3)
                    page.close()
