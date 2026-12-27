set -e
cd /home/claude/courier && python3 build.py && node --check /tmp/docks.js && node --check /tmp/uptown.js && node --check /tmp/upstairs.js
cd ../neon-roots && cp ../courier/{engine.src.html,build.py,combat.js,feel.js,scene_raid.js,scene_base.js,scene_up.js,tb.py,assets4.json,assets_docks.json,assets_raid.json,tn.py,tu.py,ground_raid.py,tr.py,ts.py,td.py,tc.py,sim.py,jump.py,roof.py,hole.py,hang.py,kick.py,pod.py,gear.py,ammo.py,sup.py,refill.py,gun.py,even.py,room.py,rooms.py,tz.py,tg.py,ship.sh} look/ && cp ../courier/maps/*.js look/maps/
git pull -q --ff-only; git add START-HERE.md setup.sh look look.html docks.html raid.html base.html upstairs.html; git commit -qm "$1"; git push -q origin HEAD 2>&1 | grep -v remote || true; git status -sb | head -1; git log --oneline -1
