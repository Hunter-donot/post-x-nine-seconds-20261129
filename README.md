# Nine seconds before the deadline

[![make.fun](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Hunter-donot/post-x-nine-seconds-20261129/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Hunter-donot/post-x-nine-seconds-20261129/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A 12-second video about the final seconds before a contest closes: entries
landing, the scoreboard settling, the moment it locks. Nine seconds of
countdown — $100 on the line, top 50 paid, the last entry landing just before
time runs out — closing on make.fun's referral end card.

Entry for the make.fun bounty:
https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600

## How it works

- `POST.json` holds the address of the X post that carries the video.
- `main.ts` (Node 22) copies `POST.json` into the output directory for the
  grader. Run it with `MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`.
- The post itself is the entry: make.fun reads its views, likes, reposts,
  quotes and replies, and scores it as views + 10 × (likes + reposts +
  quotes + replies).

## The video

- 16:9, 1920×1080, 12 seconds, H.264.
- Countdown 9 → 0 over a neon arena scoreboard, with the stakes stated on
  screen ($100, top 50 paid) and the last entry landing before the lock.
- The last 2.5 seconds are make.fun's referral end card from the press pack,
  used as-is, with the referral code typed into its field.
