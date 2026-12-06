import sys
from PIL import Image
order=['sheet','base','smile','thinking','surprised','serious','wave','presenting']
for slug in sys.argv[1:]:
    cell=512
    W=Image.new('RGB',(cell*4,cell*2),'white')
    for k,n in enumerate(order):
        im=Image.open(f'{slug}/raw/{n}.png').convert('RGBA')
        im.thumbnail((cell,cell),Image.LANCZOS)
        W.paste(im,((k%4)*cell+(cell-im.width)//2,(k//4)*cell+(cell-im.height)//2),im)
    W.save(f'{slug}/preview-review.png'); print(slug,W.size)
