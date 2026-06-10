import type { WalnutContext } from './walnut';

/** @walnut_method
 * name: List Browser Windows
 * description: List all open browser windows with index, title and URL and store summary in $[windowsInfo]
 * actionType: custom_list_browser_windows
 * context: web
 * needsLocator: false
 * category: Navigation
 */
export async function listBrowserWindows(ctx: WalnutContext) {
  // ctx.args[0] = "windowsInfo" (from $[windowsInfo]) — the variable name to store the summary
  const outputVar = ctx.args[0];

  const totalCount = await ctx.getTabCount();
  ctx.log(`Total open browser windows: ${totalCount}`);

  const windows: { index: number; title: string; url: string }[] = [];

  for (let i = 0; i < totalCount; i++) {
    await ctx.switchToTab(i);
    const title = await ctx.getTitle();
    const url = await ctx.getUrl();
    windows.push({ index: i, title, url });
    ctx.log(`[${i}] Title: "${title}" | URL: ${url}`);
  }

  // Store a JSON summary in the runtime variable (e.g. for later assertions or logging)
  const summary = JSON.stringify(windows, null, 2);
  ctx.setVariable(outputVar, summary);
  ctx.log(`Windows summary stored in $[${outputVar}]`);
}
