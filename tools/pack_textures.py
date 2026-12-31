"""Junta os 45 mapas em 2 imagens por material: cor e (normal xy + rugosidade)."""
import sys
from PIL import Image
R=sys.argv[1]+'/dark_fantasy/materials/'
L=['blackened_iron','aged_bronze','ashen_linen','wine_linen','weathered_leather','charred_wood','old_bone','crypt_flagstones','mossy_crypt']
for n in L:
    c=Image.open(R+n+'_basecolor.png').convert('RGB');m=Image.open(R+n+'_normal.png').convert('RGB').split();r=Image.open(R+n+'_roughness.png').convert('L')
    c.save(f'assets/materials/{n}_c.webp',quality=82);Image.merge('RGB',(m[0],m[1],r)).save(f'assets/materials/{n}_n.webp',quality=88)
