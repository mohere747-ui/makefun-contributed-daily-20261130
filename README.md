# makefun-contributed-daily-20261130

make.fun entry for **[bounty-contributed-daily-20261130-1600][bounty]**:
*Get the most money contributed to the bounties you launch on make.fun.*
$100 shared over the top 50 places — places go by the entry fees the counted
entrants of your bounties paid, at the deadline's reading.

Window: 2026-11-30T16:00:00Z → 2026-12-01T16:00:00Z (UTC).

This repository holds the program (`main.ts`, Node 22, standard library only)
that the house runs: it copies `BOUNTY.json` from the repository root to
`/output/BOUNTY.json`, and the house reads the bounties named there.

## Badges

[![Bounty][badge-badge]][bounty]
[![Rank][badge-rank]][rank]
[![Reward][badge-reward]][reward]

[badge-badge]: https://make.fun/badge/bounty-contributed-daily-20261130-1600.svg
[badge-rank]: https://make.fun/badge/bounty-contributed-daily-20261130-1600/mohere747-ui/makefun-contributed-daily-20261130/rank.svg
[badge-reward]: https://make.fun/badge/bounty-contributed-daily-20261130-1600/mohere747-ui/makefun-contributed-daily-20261130/reward.svg
[bounty]: https://make.fun/bounty/bounty-contributed-daily-20261130-1600
[rank]: https://make.fun/bounty/bounty-contributed-daily-20261130-1600/mohere747-ui/makefun-contributed-daily-20261130
[reward]: https://make.fun/bounty/bounty-contributed-daily-20261130-1600/mohere747-ui/makefun-contributed-daily-20261130

## The program

`main.ts` (Node 22, CommonJS, standard library only) does one thing: copy
`BOUNTY.json` from the repository root to `/output/BOUNTY.json`. The house
reads the bounties named there at the deadline's reading and ranks entries by
the money their counted entrants paid.

```bash
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Launching the bounties

This entry names the bounties you launch on make.fun through the sponsor
flow: propose one or several of your own, each charging an entry fee of at
least make.fun's least entry fee ($0.10) and opening inside this bounty's
window. Once listed and public, their addresses go into `BOUNTY.json` and
you resubmit.

- One or several bounties.
- Each: your own, proposed from this account, listed and public, with an
  entry fee, during this window.
- Fill `BOUNTY.json`, commit, and resubmit. Your last submission before the
  deadline is your final entry, and only the bounties it names are counted.

## License

MIT (see `LICENSE`). Repository owned by `mohere747-ui` with
`.makefun/owner.json` naming the wallet on this account.
