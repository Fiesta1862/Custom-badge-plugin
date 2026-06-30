import { findByProps } from "@vendetta/metro";
import { before } from "@vendetta/patcher";

// Add users and their badges here
const BADGE_DATABASE: Record<string, { id: string; description: string; icon: string }[]> = {
  "YOUR_DISCORD_ID": [
    { id: "staff", description: "Discord Staff", icon: "staff" },
    { id: "active_developer", description: "Active Developer", icon: "active_developer" },
  ],
  "FRIEND_DISCORD_ID": [
    { id: "early_supporter", description: "Early Supporter", icon: "early_supporter" },
  ],
  // Add more users here!
};

let unpatch: (() => void) | undefined;

export function onLoad() {
  const BadgeModule = findByProps("getBadges", "getBadgesForUser");

  if (!BadgeModule) return;

  unpatch = before("getBadgesForUser", BadgeModule, ([userId]) => {
    const badges = BADGE_DATABASE[userId];
    if (!badges) return;
    return [badges];
  });
}

export function onUnload() {
  unpatch?.();
}
