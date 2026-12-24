"""Check dimensions, duration, bytes, frame count and track types of review renders."""
import json, subprocess, sys
from pathlib import Path
from PIL import Image

root=Path(sys.argv[1])
data=json.loads((root/'render-results.json').read_text())
assert data['release']=='v0.1.3' and data['requests']['blocked']==0
assert len(data['results'])==8
max_web_still=max_web_movie=0
for r in data['results']:
    name=r['still']; still=root/name; movie=root/r['movie']
    expected=(r['width'],r['height'])
    with Image.open(still) as img:
        assert img.size==expected
        img.verify()
    assert still.stat().st_size==r['stillBytes']
    assert movie.stat().st_size==r['movieBytes']
    assert r['loopEndpoint']=='equal'
    info=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(movie)]))
    streams=info['streams']
    assert len(streams)==1 and streams[0]['codec_type']=='video'
    v=streams[0]
    assert (v['width'],v['height'])==expected and v['nb_frames']=='144'
    assert v['codec_name']=='h264' and v['avg_frame_rate']=='24/1'
    assert float(info['format']['duration'])==6.0
    if name.endswith('.webp'):
        assert r['stillBytes']<=150000 and r['movieBytes']<=500000
        max_web_still=max(max_web_still,r['stillBytes'])
        max_web_movie=max(max_web_movie,r['movieBytes'])
    print(f'{name}: {expected[0]}x{expected[1]}, still {r["stillBytes"]} B; silent 6 s, 144 frames, {r["movieBytes"]} B; source loop endpoints equal')
print(f'PASS: 8 stills, 8 clips; web maxima {max_web_still} B / {max_web_movie} B.')
