#!/usr/bin/env python3
"""Builds hd.html (the HD-2D test view) from index.html + hd.js. Run after changing either one."""
import pathlib,re
d=pathlib.Path(__file__).parent;s=(d/'index.html').read_text();hd=(d/'hd_art.js').read_text()+(d/'hd.js').read_text()
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
rep("const iso=(x,y,z=0)=>","let iso=(x,y,z=0)=>")
rep("m=Math.hypot(W/2+zoom*VIEW*(x-cx)-e.clientX,Hh*(.42+(zoom-1)*.3)+zoom*VIEW*(y-10-cy)-e.clientY)","m=Math.hypot(x-e.clientX,y-10-e.clientY)")
a=s.index("function draw(){");i=s.index(" $('hp').textContent",a);j=s.index("$('gbtn').onclick",i)
hud="function hudText(){\n"+s[i:j].rstrip()+"\n"
rep("function start(d){",hud+hd+"\nfunction start(d){")
(d/'hd.html').write_text(s);print('built hd.html',len(s))
