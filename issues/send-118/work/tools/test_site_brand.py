"""Integration test. Run in the website checkout after applying website.patch."""
import tempfile, unittest
from pathlib import Path
from sitekit import Site

class WebsiteExamples(unittest.TestCase):
    def test_generated_examples(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp)/'www'
            site = Site()
            pages = site.build(out)
            examples = [p for p in pages if p.get('example')]
            self.assertTrue(examples)
            for page in examples:
                with self.subTest(path=page['url']):
                    for ext in ('html', 'md'):
                        self.assertIn(page['url'], (out/f'use/index.{ext}').read_text(encoding='utf8'))
                    body = (out/page['out']).read_text(encoding='utf8')
                    self.assertIn(site.preview_tags(page['title'], page['description']), body)
                    for prop in ('og:title', 'og:description'):
                        self.assertEqual(body.count(f'property="{prop}"'), 1)
                    self.assertTrue((out/page['twin']).is_file())
                    self.assertIn('/'+page['twin'], (out/'llms.txt').read_text(encoding='utf8'))
                    self.assertTrue((out/page['out']).with_name('page.css').is_file())

if __name__ == '__main__':
    unittest.main()
