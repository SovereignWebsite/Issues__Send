"""Run with Python 3 and Playwright Chromium. Optional CHROME and AXE paths."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parent
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROME') or None,headless=True)
    p=b.new_page(viewport={'width':1280,'height':900})
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('request',lambda r:errors.append('external request') if not r.url.startswith('file:') else None)
    p.goto((root/'index.html').as_uri())
    def select(mode):
        p.locator('[value='+mode+']+span').click()
    def seek(v):
        p.evaluate("(v)=>{const el=document.querySelector('#time');el.value=v;el.dispatchEvent(new Event('input'))}",v)
    def pixels():
        return p.evaluate('document.querySelector("canvas").toDataURL()')
    def status(value):
        expect(p.locator('#state')).to_have_text(value,timeout=6000)
    for w in [320,390,1280]:
        p.set_viewport_size({'width':w,'height':844})
        p.locator('#reset').click()
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        for mode in ['swoosh','paper','dots']:
            select(mode)
            p.locator('#play').click()
            expect(p.locator('#time')).not_to_have_value('0')
            p.locator('#play').click()
            assert p.locator('#play').inner_text()=='Resume'
            seek(500);status('Encrypted')
            seek(1000);status('Open')
        select('local');p.locator('#play').click();status('Opened and verified')
        assert p.locator('#scrub').is_hidden()
        if os.getenv('AXE'):
            # CSP allows local files. Evaluate the locally provided audit in the test runner.
            p.evaluate(Path(os.environ['AXE']).read_text()+'\n;void 0')
            print('axe',w,p.evaluate('async()=> (await axe.run()).violations.map(v=>v.id)'))
        print(w,'passed')
    # Test the new study separately. The travelling dots deliberately cross.
    p.evaluate("""() => {
      const canvas=document.createElement('canvas');
      canvas.width=480;canvas.height=196;
      const c=canvas.getContext('2d',{willReadFrequently:true});
      const pose=t=>{Fold.draw(c,{sweep:t});return canvas.toDataURL()};
      const first=pose(0),mid=pose(.5),last=pose(1);
      if(mid!==pose(.5)||mid===first||mid===last)throw Error('Timeline is not repeatable');
      const marks=x=>Array.from(c.getImageData(x-60,30,120,120).data)
        .filter((_,i)=>i%4===1).map(v=>v>180);
      pose(0);const before=marks(94);
      pose(1);const after=marks(386);
      if(!before.some(Boolean)||before.some((v,i)=>v!==after[i]))throw Error('Swift changed');
      const dot=c.arc.bind(c);
      let n=0;
      c.arc=(x,y,r,...rest)=>{
        if(r>=1){
          if(x-r<0||x+r>480||y-r<0||y+r>196)throw Error('Clipped particle');
          if(x>170&&x<310)n++;
        }
        dot(x,y,r,...rest);
      };
      for(let i=0;i<=360;i++)Fold.draw(c,{sweep:i/360});
      if(n<1000)throw Error('Missing sweep');
    }""")
    print('Repeatable sweep, matching end marks and particle bounds passed')
    p.emulate_media(reduced_motion='reduce')
    p.locator('#still').wait_for()
    expect(p.locator('#still')).to_be_disabled()
    select('dots');before=pixels();seek(500);seek(1000);assert before==pixels()
    select('local');p.locator('#play').click();status('Opened and verified');assert before==pixels()
    p.evaluate("""()=>{const d=crypto.subtle.decrypt.bind(crypto.subtle);
      crypto.subtle.decrypt=async(...args)=>{await d(...args);return new ArrayBuffer(1)}}""")
    p.locator('#play').click();status('Test incomplete')
    assert not p.locator('li.active').count()
    p.evaluate("""()=>{document.querySelector('#play').click();document.querySelector('#reset').click()}""")
    status('Ready for the local test')
    result=p.evaluate('('+ (root/'check-overlap.js').read_text() +')()')
    assert not any(result.values()),result
    status('Ready for the local test')
    assert not errors,errors
    print('Static view, failed byte check, reset and 404 sampled panel states passed')
    b.close()
