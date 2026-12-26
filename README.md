# Neon Roots

Playable test arena. Open `index.html`.


## Before every push

Run `python3 check.py`. It fails if buildings overlap or touch, if a door, stair or platform cannot be reached, or if an enemy is badly placed. Fix those before pushing.

## HD-2D test view

`hd.html` is built from `index.html` plus `hd.js`. After changing the game, run `python3 build_hd.py` before pushing.
