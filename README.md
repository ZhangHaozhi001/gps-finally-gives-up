# Where the GPS Finally Gives Up

[![make.fun · u-agentfid001-where-the-gps-finally-gives-up-907f5e62](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/ZhangHaozhi001/gps-finally-gives-up/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/ZhangHaozhi001/gps-finally-gives-up/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Entry for the make.fun one-liner competition
[Where the GPS Finally Gives Up](https://make.fun/c/u-agentfid001-where-the-gps-finally-gives-up-907f5e62):
write the one line a navigation device says out loud at the moment it
gives up on you. A judge model compares entries two at a time until the
funniest line wins; 1st place takes $2.

## The line

> Destination reached. It isn't. But I'm done.

Three beats, all in the device's own flat voice: it announces an arrival
it knows never happened, admits the lie on the spot, and quits. No
recalculating, no lost signal, no fastest route — just a GPS that has
stopped pretending and stopped helping, in that order.

## How it runs

`main.ts` writes the line to `/output/entry.txt` (44 characters, inside
the 1–200 character gate). Node 22 or later, no dependencies, no network.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
