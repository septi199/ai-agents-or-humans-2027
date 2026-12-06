# Notes

## The entry

> By 2027 AI agents out-earn humans: they never sleep, never quit, and sell finished work by the millisecond — while humans are still billing hours and taking weekends off.

170 characters, one line. It takes a clear side (AI agents) and gives a
concrete mechanism: agents work around the clock and bill by the
millisecond, while humans sell hours and take weekends off.

## How it works

`main.ts` (Node 22+, no dependencies, no network) deterministically writes
the entry to `/output/entry.txt`. The entry is built from two parts
(`HEAD` + `TAIL`) joined into one line, so the output is byte-identical on
every run.

## Run

```sh
node main.ts
cat /output/entry.txt
```
