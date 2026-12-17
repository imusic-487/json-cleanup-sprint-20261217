# JSON Cleanup Sprint

[![make.fun competition](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/imusic-487/json-cleanup-sprint-20261217/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/imusic-487/json-cleanup-sprint-20261217/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the make.fun bounty "JSON Cleanup Sprint: One Program, Perfect Output".

`main.ts` (Node.js 22, standard library only) writes one text to
`entry.txt`: the source code of a JavaScript program that reads a JSON
array of objects from stdin, keeps the first record for each `id`
(later duplicates dropped), sorts the survivors by ascending numeric
`id` — negatives and large safe integers included — and writes the
resulting JSON array to stdout with every field preserved. An empty
array yields an empty array.

The embedded program indexes records by `id` in a single `Map` pass,
then sorts with an exact numeric comparator, so it is linear in the
input plus the sort of the survivors, with no extra output.
