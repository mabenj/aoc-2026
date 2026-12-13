# 🎄 Advent of Code 2026 in TypeScript

<!-- stars:start -->
| 2026 | Part 1 | Part 2 | |
| :--- | :--- | :--- | :--- |
| [Day 1](days/01/solution.ts) | ⭐ (3ms) | ⭐ (2ms) | [puzzle](https://adventofcode.com/2026/day/1) |
| [Day 2](days/02/solution.ts) | ⭐ (1ms) |  | [puzzle](https://adventofcode.com/2026/day/2) |
| [Day 3](days/03/solution.ts) | ⭐ (5ms) | ⭐ (241ms) | [puzzle](https://adventofcode.com/2026/day/3) |
| Day 4 |  |  | [puzzle](https://adventofcode.com/2026/day/4) |
| [Day 5](days/05/solution.ts) | ⭐ (8ms) |  | [puzzle](https://adventofcode.com/2026/day/5) |
| [Day 6](days/06/solution.ts) | ⭐ (26.1s) |  | [puzzle](https://adventofcode.com/2026/day/6) |
| [Day 7](days/07/solution.ts) | ⭐ (8ms) |  | [puzzle](https://adventofcode.com/2026/day/7) |
| Day 8 |  |  | [puzzle](https://adventofcode.com/2026/day/8) |
| Day 9 |  |  | [puzzle](https://adventofcode.com/2026/day/9) |
| Day 10 |  |  | [puzzle](https://adventofcode.com/2026/day/10) |
| Day 11 |  |  | [puzzle](https://adventofcode.com/2026/day/11) |
| Day 12 |  |  | [puzzle](https://adventofcode.com/2026/day/12) |
<!-- stars:end -->

## Setup

1. Install [Bun](https://bun.sh) and run `bun install`
2. `cp .env.example .env` and set `AOC_SESSION` to your adventofcode.com `session` cookie

## Usage

```
bun day [day] [--example]
```

- Creates `days/NN/` on first run: a `solution.ts` stub, an empty `example.txt`, and your downloaded `input.txt`
- Prints the puzzle link and runs both parts. A part that returns `undefined` shows as `—`
- On the real input, offers to submit the first unsolved part. Accepted answers go into `answers.json` and the table above. Answers that were already rejected, or that fall outside an earlier "too high/low" reply, are never sent
- `day` defaults to today's puzzle during Dec 1–12

`--example` runs against `example.txt` instead. An optional first line gives the expected answers per part (`-` to skip one):

```
# expect: 142 281
```

Other commands:

- `bun check` re-runs every solved day against `answers.json`
- `bun typecheck` type-checks everything

Inputs and puzzle examples are git-ignored, [as AoC asks](https://adventofcode.com/about#faq_copying).
