# My Plugins

A BB plugin that adds a **My Plugins** page to the left sidebar. The page lists
the plugins you installed directly — local path (`path:`), git (`git:`) or npm
(`npm:`) — and excludes BB builtins and BB Official store plugins. Each row
shows the name, description, source kind, version and enabled state.

## NO CLAUDE

This plugin is **not intended for use with Claude / Anthropic tools** (Claude
Code, claude-acp and similar providers).

## License

MIT — see [LICENSE](LICENSE).

## Develop

```sh
bb plugin install .   # install in place
bb plugin dev         # rebuild + reload on every save
```
