# Saved versions

Each `sites/vN` tag points directly to the original source commit recorded by ChatGPT Sites. The history retains the author, timestamps, parents and tree of each commit. File counts include the hosting manifest. No historical snapshot was reconstructed.

To inspect an earlier version without changing your working tree, run the following commands from a clone. Adjust the tag and choose an unused destination.

```sh
git fetch --tags
git worktree add --detach ../vanvas-v1 sites/v1
python -m http.server 8001 --bind 127.0.0.1 --directory ../vanvas-v1/dist
```

Open [the separate preview](http://127.0.0.1:8001/). Older versions may use different assets or browser features. Only the latest version was tested interactively during migration.

There are 26 saved versions and 27 original commits. Commit `97ffea708134ebf61554f1724b1485f02b456687` falls between versions 2 and 3 and has no separate Sites number. Versions 24 and 25 contain historical audio. Version 26 removes the music feature. The follow-up migration commit adds documentation and ignore rules.

| Saved version | Original Git commit | Files |
| --- | --- | ---: |
| [sites/v1](https://github.com/vinaywashere/vanvas/tree/sites/v1) | `2579f99946a446689edc5d96154266e91e49379b` | 5 |
| [sites/v2](https://github.com/vinaywashere/vanvas/tree/sites/v2) | `9d4cbf2691e4a63388d3bdaed3b32b6145d1374c` | 8 |
| [sites/v3](https://github.com/vinaywashere/vanvas/tree/sites/v3) | `0eddbab4ecec566da689145c4938f6b54ec0faec` | 14 |
| [sites/v4](https://github.com/vinaywashere/vanvas/tree/sites/v4) | `a1d67e1932335aa227a243e937aaeb4292bf12fd` | 30 |
| [sites/v5](https://github.com/vinaywashere/vanvas/tree/sites/v5) | `cf63fdccee47e9beba24b5ff2ed16f6c3b44e5bf` | 55 |
| [sites/v6](https://github.com/vinaywashere/vanvas/tree/sites/v6) | `97d4a42851b0aa1828eda884de26396575b17b00` | 67 |
| [sites/v7](https://github.com/vinaywashere/vanvas/tree/sites/v7) | `2ae11f8c032d597b0b13178be8a223fa2bf00c9c` | 47 |
| [sites/v8](https://github.com/vinaywashere/vanvas/tree/sites/v8) | `c9af62257984f68f91b2caf2bcff6953b93adc29` | 33 |
| [sites/v9](https://github.com/vinaywashere/vanvas/tree/sites/v9) | `0a9abd0a0f084331cb4c43019c53cc0e6f8871cd` | 47 |
| [sites/v10](https://github.com/vinaywashere/vanvas/tree/sites/v10) | `115933ef146ba7d31d5b9f6f8590ddbde2e9270c` | 74 |
| [sites/v11](https://github.com/vinaywashere/vanvas/tree/sites/v11) | `d0ecf52a9d65eddc398d9bbef6d5e2db04deb633` | 74 |
| [sites/v12](https://github.com/vinaywashere/vanvas/tree/sites/v12) | `c54b37e8ae689c4fd444d491eace30af7b2d28c3` | 74 |
| [sites/v13](https://github.com/vinaywashere/vanvas/tree/sites/v13) | `d1b509f37c30d1083c058bceaf29faa0ec4a3b19` | 74 |
| [sites/v14](https://github.com/vinaywashere/vanvas/tree/sites/v14) | `c335b2066675a408815e93a691c36ac363789e93` | 74 |
| [sites/v15](https://github.com/vinaywashere/vanvas/tree/sites/v15) | `3401a377eadc72934ece8b29392262bb624ae72f` | 74 |
| [sites/v16](https://github.com/vinaywashere/vanvas/tree/sites/v16) | `61286af832b970e0737f2cbf4f86265a00f9543b` | 100 |
| [sites/v17](https://github.com/vinaywashere/vanvas/tree/sites/v17) | `ee52eb8abdf261dbf5f48c14b84109091973672a` | 100 |
| [sites/v18](https://github.com/vinaywashere/vanvas/tree/sites/v18) | `ad6c6da0722bf6dca5abc6d896207294f6761a33` | 101 |
| [sites/v19](https://github.com/vinaywashere/vanvas/tree/sites/v19) | `dd888634062c89c653ebb44ea206c957a9c6a264` | 121 |
| [sites/v20](https://github.com/vinaywashere/vanvas/tree/sites/v20) | `08c729c0f83e2ca475670cd6e446e06286448fa5` | 121 |
| [sites/v21](https://github.com/vinaywashere/vanvas/tree/sites/v21) | `f054fa98b6b654d2bd0d243e6a33010d182ef130` | 123 |
| [sites/v22](https://github.com/vinaywashere/vanvas/tree/sites/v22) | `47b581ba53b0d64f07d2114a73d4efc1bceac152` | 123 |
| [sites/v23](https://github.com/vinaywashere/vanvas/tree/sites/v23) | `7afb48c72cb50eada4ed90b99d680ccd82be967f` | 125 |
| [sites/v24](https://github.com/vinaywashere/vanvas/tree/sites/v24) | `7051186b79e2ff0027196f19258600d9bc82e9cc` | 180 |
| [sites/v25](https://github.com/vinaywashere/vanvas/tree/sites/v25) | `331c1391e661bd17efb2990f2fdd86dd730abbee` | 180 |
| [sites/v26](https://github.com/vinaywashere/vanvas/tree/sites/v26) | `e12040c9fc9f9ba390399e193e4d6ece565b775c` | 125 |

To check that the hosted source remains unchanged on the migration branch, run `git diff --exit-code sites/v26 HEAD -- dist .openai`. This comparison should be empty at the migration commit.
