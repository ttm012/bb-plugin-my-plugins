// bb-plugin-my-plugins — a BB plugin frontend entry.
//
// The sidebar item "My Plugins" opens a page with a button that opens BB's own
// Installed plugins page pre-filtered to "Direct install" (your own plugins).
// BB stores that filter in the URL, so no DOM hacks or app patches are needed.
import { definePluginApp, useBbNavigate } from "@get-bb/plugin-sdk/app";
import { Button } from "@/components/ui/button";

// Installed plugins page + source filter "user" (Direct install:
// publisherLabel === null), as used by BB's own Filter & sort menu.
const FILTERED_INSTALLED_URL = "/plugins?view=installed&source=user";

function MyPluginsPage() {
  const navigate = useBbNavigate();
  return (
    <div className="h-full min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto box-border w-full max-w-3xl px-4 pb-4 pt-3 md:px-5 md:pt-4">
        <p className="text-sm text-muted-foreground">
          Installed plugins с фильтром Direct install — только твои плагины
          (local path, git или npm, установленные напрямую).
        </p>
        <Button
          className="mt-4"
          onClick={() => navigate.openUrl(FILTERED_INSTALLED_URL)}
        >
          Открыть Installed plugins → Direct install
        </Button>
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
