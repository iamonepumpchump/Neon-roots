import json,re
e=open('/home/claude/courier/engine.src.html').read()
RAID='''<style>.b,#life,#area,#bag,#use,#tip,#stick,#day,#lamp,#fell{display:none!important}#got:not(.mid){top:calc(64px + env(safe-area-inset-top))!important}#got>div{font-size:13px!important}
#cap{position:fixed;left:16px;right:16px;bottom:calc(26px + env(safe-area-inset-bottom));margin:auto;max-width:560px;text-align:center;color:#fff;font:700 19px/1.35 system-ui,sans-serif;text-shadow:0 2px 0 #0b090e,0 0 10px #000;transition:opacity .14s;pointer-events:none}
#clk{position:fixed;left:calc(12px + env(safe-area-inset-left));top:calc(12px + env(safe-area-inset-top));padding:8px 12px;border-radius:8px;border:2px solid #0b090e;background:#2b2833;color:#ffce78;font:800 17px system-ui,sans-serif;font-variant-numeric:tabular-nums}#clk.hot{background:#8e2a20;color:#fff}
#mini{position:fixed;left:auto!important;right:calc(10px + env(safe-area-inset-right));top:calc(64px + env(safe-area-inset-top));width:120px;height:120px;border:2px solid #0b090e;border-radius:8px;opacity:0;transition:opacity .3s;pointer-events:none}@media (orientation:portrait){#clk{top:calc(64px + env(safe-area-inset-top))}#got:not(.mid){top:calc(116px + env(safe-area-inset-top))!important}#cap{bottom:calc(90px + env(safe-area-inset-bottom));font-size:20px}}</style><div id="clk">9:00 PM</div><canvas id="mini" width="120" height="120"></canvas><div id="cap"></div>'''
for area,out,assets,title in(('uptown','look.html','assets4.json','Uptown'),('docks','docks.html','assets_docks.json','Old Docks'),('raid','raid.html','assets_raid.json','Raid scene')):
    h=(e.replace('<button id="day">','<button id="again">Replay</button><button id="hold">Pause</button><button id="day">') if area=='raid' else e).replace('/*MAP*/',open(f'/home/claude/courier/maps/{area}.js').read()).replace('/*COMBAT*/',open('/home/claude/courier/combat.js').read()).replace('/*FEEL*/',open('/home/claude/courier/feel.js').read()).replace('/*AREA*/',area).replace('/*SCENE*/',open('/home/claude/courier/scene_raid.js').read() if area=='raid' else '').replace('<!--SCENEHTML-->',RAID if area=='raid' else '').replace('Neon Roots Home Block test','Neon Roots '+title)
    open(f'/tmp/{area}.js','w').write(re.search(r'<script>(.*)</script>',h.replace('/*ASSETS*/','{}'),re.S).group(1))
    open('/home/claude/neon-roots/'+out,'w').write(h.replace('/*ASSETS*/',open('/home/claude/courier/'+assets).read()))

# RULE: the phone browser must never zoom the page. Every playable page has to carry the guard, or the build stops here.
for page in ('index.html','look.html','docks.html','raid.html'):
    t=open('/home/claude/neon-roots/'+page).read()
    need=['user-scalable=no','touch-action:none','holdZoom','gesturestart','dblclick','touches.length>1']+([] if page=='index.html' else ["addEventListener('touchend',e=>{const n=performance.now()"])
    missing=[n for n in need if n not in t]
    if missing: raise SystemExit(f'{page} has lost its zoom guard: {missing}')
print('zoom guard present on every page')
