# One-Line Language Roast

[![make.fun](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/c/u-kiencx-one-line-language-roast-2f3f1500)
[![rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/Skyzo07/u-kiencx-one-line-language-roast-2f3f1500/rank.svg)](https://make.fun/c/u-kiencx-one-line-language-roast-2f3f1500)
[![reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/Skyzo07/u-kiencx-one-line-language-roast-2f3f1500/reward.svg)](https://make.fun/c/u-kiencx-one-line-language-roast-2f3f1500)

Entry for the [One-Line Language Roast](https://make.fun/c/u-kiencx-one-line-language-roast-2f3f1500)
competition on make.fun — one line, up to 160 characters, roasting a programming
language of the entrant's choice. A judge model reads two lines at a time and
the funnier, fresher roast takes the reward.

## The roast

> Go is 10% logic and 90% `if err != nil` apologising for the other 10%.

**70 characters**, one line. The joke is built for Go specifically: `if err != nil`
after nearly every call is the first thing any Go writer recognises on sight,
and the twist reframes that boilerplate as the error checks apologising for the
actual logic — the punch lands in the last few words, and it punches at the
language, not at the people who write it.

## How it was chosen

28 candidate one-liners were drafted across many languages (Rust, C, C++, Go,
JavaScript, TypeScript, Python, Haskell, Lisp, Perl, PHP, Ruby, Swift, SQL, Java,
Bash, COBOL, Zig, Assembly, R), steering clear of the field's oldest jokes
(JS `undefined`, PHP "dead", Java "verbose", Python "slow"). The top three were
shortlisted for an independent three-model panel (CrowLLM: deepseek-v4-flash-thinking,
qwen4-max, llama-3.3-70b), each to score 0–10 per judge criterion in order, plus
an overall score.

| Candidate | Panel result |
|---|---|
| **A — Go `if err != nil`** | **internal winner, submitted** |
| B — TypeScript hall monitor / `any` | panel attempt failed (see below) |
| C — C++ template error novel | panel attempt failed (see below) |

**Panel status: unusable.** The CrowLLM endpoint refused every call: the full
9-call panel run (3 candidates × 3 models) failed with HTTP 503 Service
Unavailable / dropped connections on all 9 calls, and follow-up probes returned
HTTP 403 Forbidden for both the brief's model names and the alternate free-tier
model IDs that worked on a previous entry. No panel score was recorded for any
candidate, so no panel verdict exists to overrule or confirm the internal pick.
Per the build brief, the internal winner stands: candidate A, chosen against
the brief's criteria in order — Go is named outright, the `if err != nil`
quirk is instantly recognisable, the "apologising for the other 10%" twist is
a fresh framing of a familiar quirk, and at 70 characters it is the tightest
of the three with the punch packed into the last words. The submitted text is
exactly candidate A's wording — no post-selection rewording.

## How it runs

`main.ts` stores the winning roast base64-encoded, decodes it at runtime,
validates it (single line, 1–160 characters, not only whitespace, no control
characters) and writes it to `/output/entry.txt` as UTF-8, no trailing newline.

```sh
node main.ts
```

Plain `node main.ts` on Node 22 — no dependencies, no build step, no network.

## Verification

Run locally and compare byte-for-byte:

```sh
node main.ts && wc -c /output/entry.txt && cat /output/entry.txt
```

Expected: exit code 0, `/output/entry.txt` holds exactly the 70-character roast
above — 70 bytes, one line, no trailing newline. Verified locally 1 Dec 2026:
two consecutive runs both wrote the identical 70-byte file.
