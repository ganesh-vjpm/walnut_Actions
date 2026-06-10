import type { WalnutContext } from './walnut';

/** @walnut_method
 * name: Switch Browser Window
 * description: Switch to browser window at index ${windowIndex}
 * actionType: custom_switch_browser_window
 * context: web
 * needsLocator: false
 * category: Navigation
 */
export async function switchBrowserWindow(ctx: WalnutContext) {
  // ctx.args[0] is the resolved value of ${windowIndex} from test data
  const index = parseInt(ctx.args[0], 10);
  await ctx.switchToTab(index);
}
