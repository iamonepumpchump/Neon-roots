import json,re
e=open('/home/claude/courier/engine.src.html').read()
for area,out,assets,title in(('uptown','look.html','assets4.json','Uptown'),('docks','docks.html','assets_docks.json','Old Docks')):
    h=e.replace('/*MAP*/',open(f'/home/claude/courier/maps/{area}.js').read()).replace('/*COMBAT*/',open('/home/claude/courier/combat.js').read()).replace('/*FEEL*/',open('/home/claude/courier/feel.js').read()).replace('/*AREA*/',area).replace('Neon Roots Home Block test','Neon Roots '+title)
    open(f'/tmp/{area}.js','w').write(re.search(r'<script>(.*)</script>',h.replace('/*ASSETS*/','{}'),re.S).group(1))
    open('/home/claude/neon-roots/'+out,'w').write(h.replace('/*ASSETS*/',open('/home/claude/courier/'+assets).read()))

# RULE: the phone browser must never zoom the page. Every playable page has to carry the guard, or the build stops here.
for page in ('index.html','look.html','docks.html'):
    t=open('/home/claude/neon-roots/'+page).read()
    need=['user-scalable=no','touch-action:none','holdZoom','gesturestart','dblclick','touches.length>1']+([] if page=='index.html' else ["addEventListener('touchend',e=>{const n=performance.now()"])
    missing=[n for n in need if n not in t]
    if missing: raise SystemExit(f'{page} has lost its zoom guard: {missing}')
print('zoom guard present on every page')
