set -e
cd /home/claude/courier && python3 build.py && node --check /tmp/docks.js && node --check /tmp/uptown.js && node --check /tmp/upstairs.js && node --check /tmp/zone.js && node --check /tmp/raid.js
python3 world.py
python3 three/export_map.py && bash three/build.sh
cd ../neon-roots && cp ../courier/{engine.src.html,build.py,combat.js,feel.js,scene_raid.js,scene_base.js,scene_up.js,tb.py,assets4.json,assets_docks.json,assets_raid.json,assets_zone.json,zone_ground.py,tn.py,tu.py,ground_raid.py,tr.py,ts.py,td.py,tc.py,sim.py,jump.py,roof.py,hole.py,hang.py,kick.py,pod.py,gear.py,ammo.py,sup.py,refill.py,gun.py,even.py,net.py,three.py,zonet.py,stacks.py,room.py,rooms.py,tz.py,tg.py,boss.py,mobs.py,mobtest.py,world.py,docktest.py,slots.py,trade.py,party.py,bag.py,saved.py,ship.sh} look/ && cp -r ../courier/bosses ../courier/mobs look/ && cp ../courier/maps/*.js look/maps/ && mkdir -p server && cp ../courier/server/{server.js,world.js,world.json,bases.js,package.json,package-lock.json} server/
mkdir -p three && cp -r ../courier/three/. three/
git pull -q --ff-only; git add START-HERE.md setup.sh look server three look.html docks.html raid.html base.html upstairs.html zone.html; git commit -qm "$1"; git push -q origin HEAD 2>&1 | grep -v remote || true; git status -sb | head -1; git log --oneline -1
