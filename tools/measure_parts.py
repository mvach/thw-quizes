#!/usr/bin/env python3
"""Misst diecontent-BBox der Part-Kandidaten (kap1/kap21-Zeichen) in pt."""
from PIL import Image
import os

os.chdir('/home/matthias/workspace/thw')
S = 400 / 72
for n in ('gz_formation', 'gz_stelle', 'gz_person', 'gz_building', 'gz_land_vehicle', 'gz_tier',
          'gz_flaeche', 'gz_hazard', 'groesse_trupp', 'gz_fuehrung'):
    p = f'page/signs/{n}.png'
    im = Image.open(p).convert('RGBA')
    bbox = im.getbbox()
    content = im.crop(bbox)
    print(f'{n:14} file {im.size[0]}x{im.size[1]}  content {content.size[0]}x{content.size[1]} px'
          f' = {content.size[0]/S:.1f}x{content.size[1]/S:.1f} pt')
