// bb-plugin-my-plugins — a BB plugin frontend entry.
//
// Compiled by `bb plugin build` into dist/app.js + dist/app.css. React and
// @get-bb/plugin-sdk/app are provided by the BB app at load time (never bundled),
// so this file must be loaded by BB, not imported directly.
import { useEffect, useState } from "react";
import { definePluginApp, useRpc } from "@get-bb/plugin-sdk/app";
import type { rpcContract, MyPlugin } from "./server";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

/** The dashed box BB's own list pages use for loading and empty states. */
function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="status"
      className="rounded-lg border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground"
    >
      {children}
    </div>
  );
}

function shortSource(source: string): string {
  if (source.startsWith("path:")) return "Local path";
  if (source.startsWith("git:")) return "Git";
  if (source.startsWith("npm:")) return "npm";
  return source.split(":")[0];
}

function PluginRow({ plugin }: { plugin: MyPlugin }) {
  return (
    <li className="flex items-start gap-3 py-3">
      <Icon
        name={plugin.enabled ? "PackageCheck" : "Package"}
        className={cn(
          "mt-0.5 size-4 shrink-0",
          plugin.enabled ? "text-foreground" : "text-muted-foreground",
        )}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm font-medium">{plugin.name}</span>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-[11px]",
              plugin.enabled
                ? "bg-primary/10 text-primary"
                : "bg-muted text-muted-foreground",
            )}
          >
            {plugin.enabled ? "enabled" : "disabled"}
          </span>
        </div>
        {plugin.description ? (
          <p className="mt-0.5 text-xs text-muted-foreground">
            {plugin.description}
          </p>
        ) : null}
        <p className="mt-1 font-mono text-[11px] text-muted-foreground">
          {shortSource(plugin.source)} · v{plugin.version} · {plugin.id}
        </p>
      </div>
    </li>
  );
}

// The frame (scrolling page, centered column) matches BB's own nav-panel pages.
// Tailwind classes compile against the host theme's live CSS variables.
function MyPluginsPage() {
  const rpc = useRpc<typeof rpcContract>();
  const [plugins, setPlugins] = useState<MyPlugin[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    rpc.call("plugins_list").then(
      (result) => {
        setPlugins(result.plugins);
        setError(null);
      },
      (cause: unknown) => {
        setError(cause instanceof Error ? cause.message : String(cause));
      },
    );
  }, [rpc]);

  const enabledCount = plugins?.filter((p) => p.enabled).length ?? 0;
  return (
    <div className="h-full min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto box-border w-full max-w-3xl px-4 pb-4 pt-3 md:px-5 md:pt-4">
        <p className="text-sm text-muted-foreground">
          Plugins you installed directly — local path, git or npm. BB builtins
          and BB Official store plugins are not listed here.
        </p>
        {error === null ? null : (
          <p role="alert" className="mt-3 text-sm text-destructive">
            {error}
          </p>
        )}
        <div className="mt-4">
          {plugins === null ? (
            <EmptyState>Loading plugins…</EmptyState>
          ) : plugins.length === 0 ? (
            <EmptyState>
              No custom plugins installed yet. Install one with
              <code> bb plugin install &lt;path-or-repo&gt;</code>.
            </EmptyState>
          ) : (
            <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-card px-4">
              {plugins.map((plugin) => (
                <PluginRow key={plugin.id} plugin={plugin} />
              ))}
            </ul>
          )}
        </div>
        {plugins !== null && plugins.length > 0 ? (
          <p className="mt-2 text-xs text-muted-foreground">
            {enabledCount} of {plugins.length} enabled
          </p>
        ) : null}
      </div>
    </div>
  );
}

// The default export must be definePluginApp(...); BB interprets it after
// loading the bundle. navPanel adds a page to the left sidebar.
export default definePluginApp((app) => {
  app.slots.navPanel({
    id: "my-plugins",
    title: "My Plugins",
    icon: "Packages",
    // Routed at /plugins/my-plugins/my-plugins.
    path: "my-plugins",
    component: MyPluginsPage,
  });
});
