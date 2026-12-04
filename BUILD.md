# Prime Tech Headquarters — Pro
Status: specification; native builder output not yet generated.
Target: Marauder Pro native theme builder. Canonical design: https://github.com/xbustcodex/munder-difflin/blob/main/DESIGN.md (blob 4c4bc4c7097d6a40bf66a1927f76731f4ecbeec5).
Visual reference: user's classic floor screenshot, office canvas only; use its detailed muted sage tiles, cream walls, dark outlines, furniture proportions and top-down RPG perspective. Do not copy surrounding UI or switch to Classic.

## Builder requirements
Preserve Pro features and runtime; inspect native theme schema and validate output against it before claiming compatibility. Pixi floor, 32px tiles, integer rendering and zoom 1/2/3, 24px avatars, four cardinal directions, four frames at 8fps, 80px/s, A* navigation. Four sprite colors plus ink outline. Use canonical tokens and existing theme overrides; no blur, rounded modern UI or geometric placeholder art. Preserve actual agent state and tool events.

## Office
Largest room: server hall, exactly 18 racks in three rows of six, accessible aisles, animated LEDs, cooling, patch panels, cable trays and warning signage. Central command centre with Prime Tech Headquarters signage. Prime private office, exactly four additional private offices and seven individual open workstations (12 total). Conference room with 16 usable seats. Reception, kitchenette, bathrooms, printers, filing, whiteboards, plants and wall art. Recreation room with kitchen appliances, sofas, TV and games. All rooms connected by navigable doorways.
## Runtime
Start with Prime only. Add sprites only for actual registered agents, maximum 12 including Prime. Assign unique desks; release on removal. Prime handles available activities until other agents are added. Use real runtime events for working, waiting, blocked, tool actions and completion. Idle agents may use recreation; decorative activity never implies real task completion. Delegation button triggers actual assignment flow with existing agents walking to reserved seats, sitting, receiving assignments individually, and returning to their workstations. Handle cancellation, removal and unreachable seats.
## Seasonal layer
Toggle snow, tree, lights, garlands, wreaths, stockings, Santa hats, cocoa, gift boxes, sacks and crackers. Agents wrap and carry presents; pile grows on delivery; decorations appear after placement. Separate cosmetic state from real task status. Preserve base map when disabled.
## Updates and acceptance
Modular assets, room data, collision, interactions, theme manifest, feature toggles, version/changelog. Prior reported 1.4.0 is unverified; do not claim it as implemented. Validate native builder import, Pro feature regression, exact rack/desk/seat counts, all destinations reachable, dynamic population 1–12, no phantom agents, full delegation cycle, recreation, seasonal toggles, persistence, reduced motion and visual comparison. No changes to installed executable. No release until tested.
