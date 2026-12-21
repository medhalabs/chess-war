'use client';
// Ad hooks. The game already calls these at the right moments; they do nothing until an
// ad network (for example a game portal's SDK or Google's H5 Games Ads) is connected here.
export const ads = {
  /** Shown between levels. The game calls this after every few wins. */
  async interstitial(): Promise<void> {},
  /** Rewarded ad, for example before a free extra hint. Returns true when the reward is earned. */
  async rewarded(): Promise<boolean> { return true; },
};
