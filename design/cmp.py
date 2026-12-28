import subprocess,shutil
from PIL import Image
from playwright.sync_api import sync_playwright
import base64,sys
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={'width':390,'height':844}); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:1'"); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
    g.goto('file:///home/claude/neon-roots/zone.html'); g.wait_for_function('window.ready',timeout=90000); E=g.evaluate
    print(E("[BOX.length,PROPS.length,LAMPS.length]"))
    E("night=false;foes.forEach(f=>f.mad=0);hero.x=X(800,1150);hero.y=Y(800,1150);0"); g.wait_for_timeout(1200); g.screenshot(path=f'/tmp/{sys.argv[1]}_phone.png')
    E("hero.x=0; hero.y=1150; vw=4720; vh=2500; cv.width=dk.width=emc.width=vw; cv.height=dk.height=emc.height=vh; g.imageSmoothingEnabled=false; 0"); g.wait_for_timeout(2500)
    open(f'/tmp/{sys.argv[1]}.png','wb').write(base64.b64decode(E("cv.toDataURL()").split(',')[1])); print(er[:3]); b.close()
