# saved bases: one player saves a stack, another sees it, raids a copy, their own base stays theirs; survives a server restart
import subprocess,time,os,json,urllib.request
from playwright.sync_api import sync_playwright
env={**os.environ,'PORT':'8769'}
if os.environ.get('TEST_DB'): env['DATABASE_URL']=os.environ['TEST_DB']
def start():
    s=subprocess.Popen(['node','server.js'],cwd='/home/claude/courier/server',env=env); time.sleep(1); return s
req=lambda p,d=None:urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:8769'+p,data=d),timeout=10)
srv=start()
try:
  with sync_playwright() as p:
    b=p.chromium.launch(); er=[]; G=[]
    for i in range(2):
        c=b.new_context(viewport={'width':390,'height':844}); c.add_init_script("window.NR_SERVER='ws://127.0.0.1:8769'"); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///home/claude/neon-roots/base.html'); g.wait_for_timeout(2500); G.append(g)
    a,z=G
    print('server:',req('/').read().decode())
    a.click('#plans button[data-p="B"]'); a.screenshot(path='save.png'); a.click('#bSave'); a.wait_for_timeout(1500); print('list:',req('/bases').read().decode())
    z.click('#plans button[data-p="A"]'); mine=z.evaluate("localStorage.getItem('nrbase1')")
    z.click('#bOthers'); z.wait_for_timeout(1500); z.screenshot(path='others.png'); z.click('#list button:text("Raid")'); z.wait_for_timeout(3500)
    print('raiding:',z.url.split('/')[-1],z.evaluate('document.body.className')); z.screenshot(path='visit.png')
    z.click('#bHome'); z.wait_for_timeout(2500); print('left to',z.url.split('/')[-1],'| own base unchanged',z.evaluate("localStorage.getItem('nrbase1')")==mine)
    for bad in (b'{}',b'{"k":"abcdefgh12","b":{"core":"1,1","t":[{},{},{}],"e":[{},{},{}]}}',b'x'*50000):
        try: req('/bases',bad); print('bad accepted!')
        except Exception as e: print('bad refused',str(e)[:40])
    srv.kill(); srv.wait(); srv=start(); print('after restart:',req('/bases').read().decode()[:60])
    print('errors',er); b.close()
finally: srv.kill()
