from pathlib import Path
from PIL import Image, ImageOps
import xml.etree.ElementTree as ET
import subprocess
from copy import deepcopy
base=Path('outputs/CaterBatch-brand')
im=Image.open(next(Path('/Users/prajaktagaikwad/.codex/generated_images/01a21140-e640-78d3-abbd-ac05771fd42d').glob('*41121*')))
def trace(name,box):
    crop=im.crop(box).convert('L')
    crop=crop.resize((crop.width*8,crop.height*8),Image.Resampling.LANCZOS).point(lambda x:255 if x>158 else 0)
    crop=crop.crop(crop.getbbox())
    ImageOps.invert(crop).convert('1').save('work/'+name+'.pbm')
    subprocess.run(['potrace','work/'+name+'.pbm','--svg','--opttolerance','.35','--unit','5','-o','work/'+name+'.svg'],check=True)
    root=ET.parse('work/'+name+'.svg').getroot()
    g=next(i for i in root if i.tag.endswith('}g'))
    g.attrib.pop('fill',None)
    for sub in g.iter():sub.tag=sub.tag.split('}')[-1]
    return ET.tostring(g,encoding='unicode'),crop.width,crop.height
m,mw,mh=trace('pan-mark',(49,10,94,54))
w,ww,wh=trace('wordmark',(97,10,258,53))
def svg(name,view,body,color):
    (base/'logos'/name).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {view[0]:.3f} {view[1]:.3f}" role="img" aria-label="CaterBatch"><g fill="{color}">{body}</g></svg>')
for label,color in [('primary','#103D30'),('reverse','#FFF9EB'),('black','#141916')]:
    svg('mark-'+label+'.svg',(mw,mh),m,color)
    svg('wordmark-'+label+'.svg',(ww,wh),w,color)
    svg('horizontal-'+label+'.svg',(mw+ww+65,mh),m+f'<g transform="translate({mw+65} {(mh-wh)/2})">{w}</g>',color)
    scale=1.4
    svg('stacked-'+label+'.svg',(ww,mh*scale+65+wh),f'<g transform="translate({(ww-mw*scale)/2} 0) scale({scale})">{m}</g><g transform="translate(0 {mh*scale+65})">{w}</g>',color)
s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#103D30"/><g fill="#FFF9EB" transform="translate(10 {(64-mh*44/mw)/2}) scale({44/mw})">{m}</g></svg>'
(base/'favicons/favicon.svg').write_text(s)
