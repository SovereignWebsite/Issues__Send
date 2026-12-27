import pathlib,json
D=pathlib.Path('.')
M=lambda x,y,s:f'<rect class="mark" x="{x}" y="{y}" width="{s}" height="{s}" rx="{s*.22:.2f}"/>'
P=lambda *d:''.join(f'<path d="{x}"/>' for x in d)
R=lambda x,y,w,h,r:f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"/>'
I={ # things: one coloured mark. doings: none
'file':P('M13.5 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5z','M13.5 3v3.5a2 2 0 0 0 2 2H19')+M(8.6,12,5),
'secret':R(2.5,6.5,19,11,3.2)+P('M6.7 12h.01','M10.6 12h.01')+M(13.6,9.7,4.6),
'letter':R(2.5,5,19,14,2.6)+P('M3.4 7.2 12 13l8.6-5.8')+M(9.7,14.1,4.6).replace('class="mark"','class="mark over"'),
'card':R(4.5,2.5,15,19,2.6)+P('M8 18h8')+R(7.6,6.2,3.6,3.6,.8)+R(12.8,11.2,3.6,3.6,.8)+R(7.6,11.2,3.6,3.6,.8)+M(12.4,5.8,4.4),
'open':P('M3 10.4V18.500a2.500 2.500 0 0 0 2.500 2.500h13a2.500 2.500 0 0 0 2.500-2.500v-8.100','M3 10.600l9 5.800 9-5.800','M3 10.500 6.800 7.400','M21 10.500l-3.800-3.100')+M(9.4,5.2,5.2)+P('M12 2.700V1.900','M7.400 4.200l-.6-.6','M16.600 4.200l.6-.6'),
'people':'<circle cx="8.6" cy="8.2" r="3.4"/>'+P('M2.6 19.6c.4-3.7 2.9-5.6 6-5.6s5.6 1.9 6 5.6','M17.2 14.3c2.5.3 3.9 2 4.2 4.8')+M(15.1,5.7,4.6),
'key':'<circle cx="7.4" cy="12" r="4.9"/>'+P('M12.3 12h8.9v3.6','M17.4 12v2.8')+M(5.6,10.2,3.6),
'browser':R(2.5,4,19,16,2.6)+P('M2.9 9h18.2')+M(9.8,12.2,4.6),
'drive':P('M7.2 18.5h10.1a4 4 0 0 0 .7-7.94A6.1 6.1 0 0 0 6.3 9.1a4.75 4.75 0 0 0 .9 9.4z')+M(9.9,11.4,4.4),
'try':P('M9 3h6','M10.2 3v6L4.9 18a2 2 0 0 0 1.7 3h10.8a2 2 0 0 0 1.7-3l-5.3-9V3')+M(9.8,14.4,4.2),
'copy':R(8.5,8.5,12,12,2.4)+P('M15.5 5.5V5A1.5 1.5 0 0 0 14 3.5H5A1.5 1.5 0 0 0 3.5 5v9A1.5 1.5 0 0 0 5 15.500h.5'),
'paste':R(5,4.500,14,16.500,2.4)+P('M9 4.500V4A1.200 1.200 0 0 1 10.200 2.800h3.600A1.200 1.200 0 0 1 15 4v.5a1.500 1.500 0 0 1-1.500 1.500h-3A1.500 1.500 0 0 1 9 4.500z'),
'share':P('M12 14.500V3.500','M7.800 7.300 12 3.200l4.200 4.100','M7 11H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-1'),
'save':P('M12 3.500v11','M7.800 10.600 12 14.700l4.200-4.100','M4 17.500v1A2.500 2.500 0 0 0 6.500 21h11a2.500 2.500 0 0 0 2.500-2.500v-1'),
'picture':R(3,4,18,16,2.6)+P('M3.300 16.500l4.700-4.700 4 4 2.500-2.500 6 5.700')+'<circle cx="15.6" cy="8.700" r="1.300"/>',
'pencil':P('M4 20l1-4.200L16.300 4.500a1.900 1.900 0 0 1 2.700 0l.5.5a1.900 1.900 0 0 1 0 2.700L8.200 19z','M14.300 6.500l3.200 3.200'),
'leave':P('M14 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7','M10.500 12H21','M17.300 8.200 21 12l-3.700 3.800'),
'bin':P('M4 6.500h16','M9 6.500V5a1.500 1.500 0 0 1 1.500-1.500h3A1.500 1.500 0 0 1 15 5v1.500','M6.200 6.500 7 19a2 2 0 0 0 2 1.800h6a2 2 0 0 0 2-1.800l.8-12.500','M10.300 10.800v6','M13.700 10.800v6'),
'clock':'<circle cx="12" cy="12" r="8.700"/>'+P('M12 7v5.200l3.300 2'),
'eye':P('M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z')+'<circle cx="12" cy="12" r="2.700"/>',
'check':P('M5 12.500l4.600 4.500L19 7.500'),'plus':P('M12 5v14','M5 12h14'),'down':P('M6.500 9.500 12 15l5.500-5.500'),'next':P('M9.500 6.500 15 12l-5.500 5.500'),'back':P('M14.500 6.500 9 12l5.500 5.500'),'close':P('M6.500 6.500l11 11','M17.500 6.500l-11 11'),
}
st='fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"'
css='<style>.mark{fill:#F6A623;stroke:none}.over{stroke:#fff;stroke-width:1.4}svg{color:#0F1424}@media(prefers-color-scheme:dark){svg{color:#fff}.over{stroke:#143844}}</style>'
for n,s in I.items(): (D/'icons'/f'{n}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" {st}>{css if "mark" in s else ""}{s}</svg>\n')
(D/'icons.js').write_text('// Made by icons.py. A thing has one coloured mark, as in our drawings; a doing has none.\nconst ICONS = '+json.dumps(I,indent=0)+"\nconst icon = (n, c = '') => `<svg class=\"i ${c}\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">${ICONS[n]}</svg>`\n")
print(len(I))
