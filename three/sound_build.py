# copies the game's current sound code into sound_old.js, so the test page plays exactly what the game plays
import re,pathlib
here=pathlib.Path(__file__).parent
feel=next(p for p in [here/'../look/feel.js',here/'../feel.js'] if p.exists()).read_text()
body=feel[feel.index('function tone('):feel.index('function snd(')]
nums=(here/'numbers.mjs').read_text()
extra=[re.search(r'^VOICES\.%s=.*?};'%k,nums,re.M).group(0) for k in ('thud','crack','warn')]
(here/'sound_old.js').write_text("// made by sound_build.py from look/feel.js. Do not edit.\n"+body+'\n'.join(extra)+"\nexport{VOICES};\n")
