# Mira and the Brass Cuckoo

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/konisetiawan/best-point-and-click-game-20261206-2000-entry/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/konisetiawan/best-point-and-click-game-20261206-2000-entry/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

Mira and the Brass Cuckoo is a one-scene point-and-click adventure set in a clockmaker's attic at dusk. Mira has to untangle what the brass cuckoo clock, a locked trunk, a dried fish, and a brass key have to do with each other, all while Tofu the cat keeps making it clear that he remembers being fed.

## Run it

Serve `game/` over HTTP and open it in a desktop browser:

```sh
cd game && python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

Screenshots:

```sh
NODE_PATH=/home/hatch/workspace/shot/node_modules node capture.cjs
```

Entry renderer:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```
