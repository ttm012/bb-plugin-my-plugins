// bb-plugin-my-plugins — a BB plugin backend entry.
//
// Shows the plugins installed directly by the user (local path, git, npm),
// excluding bb builtins and BB Official store plugins. The sidebar page
// (app.tsx) reads the list over RPC.
import { defineRpcContract, type BbPluginApi } from "@get-bb/plugin-sdk";
import { z } from "zod";

const pluginSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  version: z.string(),
  source: z.string(),
  enabled: z.boolean(),
});
export type MyPlugin = z.infer<typeof pluginSchema>;

export const rpcContract = defineRpcContract({
  plugins_list: {
    input: z.null(),
    output: z.object({ plugins: z.array(pluginSchema) }),
  },
});

export default async function plugin(bb: BbPluginApi) {
  bb.log.info("loaded");

  bb.rpc.register(rpcContract, {
    plugins_list: async () => {
      const result = await bb.sdk.plugins.list();
      const all = Array.isArray(result) ? result : result.plugins;
      // Custom = installed directly by the user: not a bb builtin, not offered
      // by the BB official store, and not from the BB Community marketplace
      // (publisherLabel). This matches Installed plugins → Source →
      // Direct install: local path installs plus git/npm installs by URL.
      const custom = all.filter(
        (p) =>
          !p.source.startsWith("builtin:") &&
          p.offeredBy == null &&
          p.publisherLabel == null,
      );
      return {
        plugins: custom.map((p) => ({
          id: p.id,
          name: p.name,
          description: p.description ?? "",
          version: p.version,
          source: p.source,
          enabled: p.enabled,
        })),
      };
    },
  });

  bb.onDispose(() => {
    bb.log.info("disposed");
  });
}
