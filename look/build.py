import json,re
e=open('/home/claude/courier/engine.src.html').read()
for area,out,assets,title in(('uptown','look.html','assets4.json','Uptown'),('docks','docks.html','assets_docks.json','Old Docks')):
    h=e.replace('/*MAP*/',open(f'/home/claude/courier/maps/{area}.js').read()).replace('/*COMBAT*/',open('/home/claude/courier/combat.js').read()).replace('/*AREA*/',area).replace('Neon Roots Home Block test','Neon Roots '+title)
    open(f'/tmp/{area}.js','w').write(re.search(r'<script>(.*)</script>',h.replace('/*ASSETS*/','{}'),re.S).group(1))
    open('/home/claude/neon-roots/'+out,'w').write(h.replace('/*ASSETS*/',open('/home/claude/courier/'+assets).read()))
