# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun bounty](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![entry rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/yappp4/json-cleanup-sprint/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![entry reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/yappp4/json-cleanup-sprint/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

An entry for the [make.fun](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
bounty "JSON Cleanup Sprint: One Program, Perfect Output". `main.ts`
writes the entry program to `entry.txt` in the harness output
directory. That program is a Node.js 22 standard-library solution to
the cleanup task: it reads a JSON array of objects from stdin, keeps
the first record for each `id`, sorts the survivors by ascending
numeric `id`, and writes the resulting JSON array to stdout with
every field preserved.

## How it works

One pass over the parsed array fills a `Map` keyed by `id`, setting
an id only the first time it appears, so a later duplicate carrying
different data is dropped and the first record survives untouched.
The survivors are then sorted with a value comparison
(`a.id < b.id ? -1 : a.id > b.id ? 1 : 0`), never a string
comparison, so negative ids and large safe integers order
numerically. Records are never rebuilt or filtered field by field,
which is what preserves every field exactly as parsed, and an empty
input array simply produces `[]`. The work is linear for the
deduplication pass plus the unavoidable sort, with no quadratic
scans and no output beyond the resulting JSON array.

## Run it

Generate the entry text (Node.js 22.18 or later runs `main.ts`
directly):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

The generated program itself reads stdin and writes stdout:

```sh
echo '[{"id":2,"v":"b"},{"id":-1,"v":"a"},{"id":2,"v":"dup"}]' \
  | node --input-type=module -e "$(cat /tmp/out/entry.txt)"
# [{"id":-1,"v":"a"},{"id":2,"v":"b"}]
```

## Cases covered

- Empty array in, empty array out.
- Duplicate ids with different data: the first record wins.
- Negative ids sort before zero and positives, by value.
- Large safe-integer ids (near `Number.MAX_SAFE_INTEGER`) keep
  their numeric order.
- Every field of a surviving record is preserved, nested values
  included, because records pass through as parsed.

## License

MIT. See [LICENSE](LICENSE).
