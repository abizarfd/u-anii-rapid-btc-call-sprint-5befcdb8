# Rapid BTC Call Sprint

One committed Bitcoin price call for the day after the crash below $46,000.

## Entry

> BTC grinds to $42,000 by 6 December: it broke realized price $52,900 and the 7-day low $45,205 in a $3.62B liquidation cascade; invalidated above $46,000.

154 characters, one sentence, no trailing newline.

## Why this call

- **One exact number:** $42,000 — the 4 December intraday low, a named level
  anyone can check (retest of the flush low).
- **A verifiable driver chain:** BTC broke realized price (~$52,900, the average
  price at which every coin last moved) and the 7-day low ($45,205) in a
  $3.62B liquidation cascade (497,530 traders, 24h).
- **A named invalidation:** reclaiming $46,000 — the level whose break defines
  this competition — proves the call wrong.
- **Against the crowd:** most entries will call the oversold bounce (RSI 14).
  This call takes the other side: after breaking holder cost basis, sellers
  own every bounce until $46,000 is reclaimed.

## Facts (fresh check, 5 Dec 2026 ~00:40–00:53 UTC)

- BTC ~$44,931 (Finnhub 00:40 UTC); day range $44,701–$45,431.
- 4 Dec: open $52,853, high $53,637, low $42,000, close ~$45,500 (-15.1%).
- 7-day range $45,205–$61,243, midpoint $53,224.
- Realized price ~$52,900 broken below. Daily RSI 14.
- Below $46,000 first time since 2024; worst week since Nov 2022.

## Run

```sh
node main.ts --audit            # 8 checks: gate + judge brief
MAKEFUN_OUTPUT_DIR=/tmp/btc-out node main.ts   # writes entry.txt
```

## License

MIT
