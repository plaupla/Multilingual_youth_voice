"""Builds wiki-pages.xml (for Special:Import or importDump.php) from the .wiki files here.
Filenames use _ for spaces and the first _ after a namespace word stands for the colon."""
import pathlib, html, datetime
here = pathlib.Path(__file__).parent
names = {
    'Template_Respons_Wikithon.wiki': 'Template:Respons Wikithon',
    'Template_TS_status.wiki': 'Template:TS status',
    'Form_Respons_Wikithon.wiki': 'Form:Respons Wikithon',
    'Wikithon_Anak_Banyumas_tetap_sekolah.wiki': 'Wikithon:Anak Banyumas tetap sekolah',
    'Category_Respons_Wikithon.wiki': 'Category:Respons Wikithon',
    'Main_Page.wiki': 'Main Page',
}
ts = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
out = ['<mediawiki xmlns="http://www.mediawiki.org/xml/export-0.11/" version="0.11" xml:lang="en">']
for f, title in names.items():
    text = (here / f).read_text(encoding='utf-8')
    out.append(f"""  <page>
    <title>{html.escape(title)}</title>
    <revision>
      <timestamp>{ts}</timestamp>
      <contributor><username>Multilingual Youth Voice setup</username></contributor>
      <comment>Multilingual Youth Voice test pages</comment>
      <model>wikitext</model>
      <format>text/x-wiki</format>
      <text xml:space="preserve">{html.escape(text, quote=False)}</text>
    </revision>
  </page>""")
out.append('</mediawiki>\n')
(here / 'wiki-pages.xml').write_text('\n'.join(out), encoding='utf-8')
print('wrote wiki-pages.xml with', len(names), 'pages')
