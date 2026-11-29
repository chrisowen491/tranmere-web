import { expect, it } from "vitest";
import { buildMostUsedXi } from "../lib/seasonStoryData";
import type { PlayerStatisticsView } from "../lib/playerStatistics";

it("includes left and right backs by appearances and places them on their respective flanks", () => {
  const player = (Player: string, position: string, starts: number) =>
    ({
      Player,
      profile: { position },
      starts,
      subs: 0,
    }) as PlayerStatisticsView;
  const squad = [
    player("McGee", "Goalkeeper", 9),
    player("Senior", "Right Back", 15),
    player("Slater", "Left Back", 14),
    ...["Smith", "Faulkner", "Nevett", "Turnbull"].map((name, index) =>
      player(name, "Central Defender", 13 - index),
    ),
  ];
  expect(buildMostUsedXi(squad)[2].map(({ Player }) => Player)).toEqual([
    "Slater",
    "Smith",
    "Faulkner",
    "Senior",
  ]);
});
