# My Plugins

A BB plugin that adds a **My Plugins** page to the left sidebar. Its button
opens BB's own **Installed plugins** page pre-filtered to **Direct install** —
only the plugins you installed directly (local path, git or npm), excluding BB
builtins, BB Official store plugins and BB Community marketplace plugins.

BB stores that filter in the URL (`/plugins?view=installed&source=user`), so the
plugin uses BB's own navigation (`useBbNavigate().openUrl`) — no DOM hacks.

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
