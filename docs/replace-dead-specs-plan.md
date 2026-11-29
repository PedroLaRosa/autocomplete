# Plan: replace or remove dead specs

Prepared 2026-11-29. Not started yet.

An audit of all 739 specs in `SUPPORTED_CLIS.md` flagged 94 tools as archived, dead-service, deprecated, replaced or unmaintained. A second pass independently re-checked every flag. This plan covers two of those groups:

- **Archived / dead service / officially deprecated, and replaced by a named successor (58 specs):** replace each with its successor. If there's no successor, delete the spec. If the successor's spec already exists, just delete the old one.
- **Unmaintained (33 specs):** keep them in this repo and tackle them elsewhere (list in section F). The only change here: when the alternative has no spec in this repo, add one.

Result: 48 deleted, 6 renamed, 3 rewritten in place, 11 new successor specs plus 1 new alternative spec (`security`), and 1 kept (`create-redwood-app`, see decision 4).

## Open decisions (defaults used below)

1. **`speedtest`:** Ookla's official CLI hasn't had a release since 2022-08. speedtest-go (showwin/speedtest-go, v1.8.3, 2026-09-01, Homebrew core) is maintained and installs the same `speedtest` binary. **Default: speedtest-go.**
2. **`snaplet`:** its seed successor `@snaplet/seed` (bin `snaplet-seed`) has had no release since 2024-07-30 and no code commits since 2024-08. **Default: delete only, no successor spec.**
3. **Old names the successors still install** (`sfdx` and `graphcdn`; `tns`, `ua` and `ubuntu-advantage`): each could stay as a one-line alias file so people typing the old name keep completions. **Default: drop them.**
4. **`create-redwood-app`** was flagged "replaced by create-rwsdk". That conflicts with the second pass, which found RedwoodJS is still officially supported. **Default: keep it, out of scope.**
5. **Riskiest deletions:** `youtube-dl` (its main branch still gets security fixes and ytdl-nightly releases, but the last stable release is 2021.12.17 and Homebrew removed the formula on 2025-11-24) and `pod` (CocoaPods is in maintenance mode and Trunk goes read-only on 2026-12-02, but it's still widely used). **Default: delete both, per the rule.**

## A. Delete: no successor (18)

`git rm`:

- `@usermn/sdc`, `authchanger`, `charm`, `cicada`, `copilot` (AWS Copilot), `datree`
- `hyper`, `svokit`, `twiggy`, `@fig/publish-spec`, `deta`, `space`
- `hop`, `onboardbase`, `figterm`, `tailcall`
- `kdoctor` (its successor is an IDE plugin, not a CLI)
- `snaplet` (decision 2)

## B. Delete: the successor's spec already exists (13)

| Remove | Already covered by |
|---|---|
| `awsume` | `aws` |
| `create-react-app` | `create-vite` |
| `deployctl` | `deno deploy` (in `deno.ts`) |
| `ganache-cli`, `truffle` | `hardhat` |
| `pod` | `swift package` (in `swift.ts`) |
| `exa` | `eza` |
| `expo-cli` | `expo` |
| `hub` | `gh` |
| `tfsec` | `trivy` |
| `tns` | `ns` |
| `ua`, `ubuntu-advantage` | `pro` |

## C. Rename: the content already describes the successor (6)

`git mv`, then update `name` and the header comment. No other spec imports these files.

| Old | New | Note |
|---|---|---|
| `sfdx.ts` | `sf.ts` | already Salesforce CLI v2.159.7 (`@salesforce/cli`, bins `sf` and `sfdx`) |
| `shadcn-ui.ts` | `shadcn.ts` | also bump 4.23.0 → 4.23.1 (npm `shadcn`) |
| `zapier.ts` | `zapier-platform.ts` | `zapier-platform-cli` 19.3.0; the `zapier` bin was dropped in 19.0.0 |
| `graphcdn.ts` | `stellate.ts` | npm `stellate` 3.2.38 (bins `stellate` and `graphcdn`) |
| `nu.ts` | `nup.ts` | `@antfu/ni` 30.6.0; frees `nu`, which is nushell's binary |
| `nrm.ts` | `nun.ts` | `@antfu/ni` 30.6.0; frees `nrm`, which is the npm registry manager |

## D. Rewrite in place: same binary name (3)

| Spec | Resync to | Note |
|---|---|---|
| `git-flow.ts` | git-flow-next v2.1.0 (gittower/git-flow-next, `brew git-flow-next`) | it installs `git-flow`; `src/git.ts:4026` does `loadSpec: "git-flow"` and keeps working. Its commands differ from AVH. |
| `speedtest.ts` | speedtest-go v1.8.3 (decision 1) | also `git rm speedtest-cli.ts`, which only `speedtest.ts` loads |
| `coda.ts` | `@superhuman/plugins-sdk` 1.22.0 | it still ships `coda` (plus `packs`, `plugins` and `superhuman`); `@codahq/packs-sdk` is npm-deprecated |

## E. Write the successor spec and delete the predecessor (11 new, 16 removed)

One commit per row: add the new spec with `/sync-cli-spec` and `git rm` its predecessors.

| Delete | New spec | Source | Version |
|---|---|---|---|
| `aftman`, `volta` | `mise.ts` | jdx/mise, `brew mise` | 2026.11.14 |
| `googler` | `ddgr.ts` | jarun/ddgr, `brew ddgr` | 2.2 (target the 2.2 flags) |
| `neofetch` | `fastfetch.ts` | fastfetch-cli/fastfetch, `brew fastfetch` | 2.72.0 |
| `meroxa` | `conduit.ts` | conduitio/conduit, `brew conduit` | 0.22.0 (inferred successor) |
| `fig/` (versioned dir), `q`, `cw` | `kiro-cli.ts` | `brew --cask kiro-cli` (closed source, ships only `kiro-cli`) | 3.7.1 |
| `start-storybook`, `build-storybook` | `storybook.ts` | npm `storybook` (bins `storybook`; `sb` comes from a separate alias package) | 10.6.9 |
| `vue` | `create-vue.ts` | npm `create-vue` | 3.24.0 |
| `create-react-native-app` | `create-expo-app.ts` | npm `create-expo-app` (wrapper around `create-expo`) | 5.0.0 |
| `create-remix` | `create-react-router.ts` | npm `create-react-router` | 8.5.3 |
| `dotenv-vault` | `dotenvx.ts` | npm `@dotenvx/dotenvx` (bins `dotenvx` and `dx`) | 2.38.2 |
| `rome` | `biome.ts` | npm `@biomejs/biome`, `brew biome` | 2.6.9 |
| `youtube-dl` | `yt-dlp.ts` | yt-dlp/yt-dlp, `brew yt-dlp` | 2026.11.23 |

## F. Unmaintained: keep here, tackle in another repo (33)

The only change in this repo: add `security.ts`, built into macOS at `/usr/bin/security` (the alternative to `wifi-password` is `security find-generic-password -wa <SSID>`). It's a large Keychain CLI with dozens of subcommands, so it's the biggest single item in this plan.

| CLI | Last activity | Alternative | Alternative has a spec here? |
|---|---|---|---|
| `sl` | 2017-04 | — | — |
| `wifi-password` | 2016-07 | macOS `security` | **no: add `security.ts`** |
| `adr` | 2020-03 | — | — |
| `goto` | 2020-11 | zoxide | yes |
| `ag` | 2020-12 | rg | yes |
| `wrk` | 2021-02 | k6 / oha | yes (`k6`) |
| `tangram` | 2021-08 | — | — |
| `dog` | 2021-10 | doggo | yes |
| `quickmail` | 2021-11 | — | — |
| `okta` | 2022-03 | — | — |
| `vr` | 2022-07 | `deno task` | yes (`deno`) |
| `create-completion-spec` | 2022-08 | — | — |
| `elm-json` | 2022-10 | — | — |
| `publish` | 2023-04 | — | — |
| `spotify` | 2023-04 | — | — |
| `dtm` | 2023-05 | — | — |
| `agrippa` | 2023-06 | — | — |
| `yalc` | 2023-07 | — | — |
| `httpy` | 2023-07 | http (HTTPie) | yes |
| `trex` | 2023-08 | `deno add` | yes (`deno`) |
| `autojump`, `j` | 2023-08 | zoxide | yes (`j` loads `autojump`; handle them together) |
| `z` | 2023-12 | zoxide | yes (`z.ts` also completes zoxide's `z`) |
| `ts-node` | 2023-12 | tsx | yes |
| `tldr` (C client) | 2023-12 | tlrc | blocked: tlrc also installs `tldr`, so adopting it means rewriting `tldr.ts` |
| `sapphire` | 2024-01 | — | — |
| `create-web3-frontend` | 2024-02 | — | — |
| `envchain` | 2024-04 | — | — |
| `mailsy` | 2024-05 | — | — |
| `defaultbrowser` | 2024-09 | — | — |
| `gltfjsx` | 2024-11 | — | — |
| `@withfig/autocomplete-tools` | 2025-01 | — | — (the repo's scripts use the `autocomplete-tools` bin through the `@tabsmith` fork) |
| `lvim` | 2025-06 | LazyVim / AstroNvim | not CLIs (nvim configs); `nvim` has a spec |

## Execution

1. Branch `chore/replace-dead-specs` off `main`.
2. One commit for sections A, B and C (mechanical). Run `pnpm test`.
3. Sections D, E and the `security` spec from F: 15 independent spec writes with `/sync-cli-spec`, which can run in parallel (one worktree per spec). Each commit adds the new spec and removes its predecessor(s).
4. Run `pnpm test && pnpm lint && pnpm cli-list` to regenerate `SUPPORTED_CLIS.md`, commit, and open the PR.

Cross-references checked: the only imports or `loadSpec` calls between affected specs are `git` → `git-flow` (kept, rewritten), `speedtest` → `speedtest-cli` (both handled in D), `build-storybook` → `start-storybook` (both deleted in E), and `j` → `autojump` (both kept).

Refuted flags (keep, not in scope): `pocketbase` (the repo moved hosts; the project is active, but its spec is at v0.40.6 and could be bumped to v0.42.3) and `redwood` (still officially supported).
