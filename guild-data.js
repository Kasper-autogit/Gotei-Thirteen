// Use Pacific time with -08:00 for PST or -07:00 for PDT.
// Add an outing with start, end, title, description. Optional recap appears after it ends.
// Leave start and end empty to show an idea, or remove the object to hide it.
// Once both dates are set, the idea becomes a scheduled outing and expires automatically.
const openings = []; // Optional labels such as "Healers" or "Ranged DPS"
const outings = [
    {
        start: "",
        end: "",
        title: "Return to Azeroth",
        description: "Meet at the gates of Orgrimmar for a guild photo, then split into dungeon groups or head out for world PvP. All levels welcome. Tell us which night works for you in Discord."
    },
    {
        start: "2026-11-21T00:00:00-08:00",
        end: "2026-11-23T00:00:00-08:00",
        title: "Stranglethorn Vale PvP Weekend",
        description: "Meet up for world PvP in Stranglethorn Vale.",
        recap: "From the docks at Booty Bay to camp in the jungle, see our weekend in the Guild Chronicles."
    }
];

// [filename stem, date, category, title]. Use assets/memories/name.webp and name-sm.webp.
const memories = [
    ["redemption", "2026-12-07", "Maraudon", "Tyrael finally learns Redemption"],
    ["cyclone", "2026-11-22", "Guild art", "Scarlet Champions Against the Cyclone"],
    ["hunt", "2026-11-21", "World PvP", "Tyrael chases a hunter"],
    ["camping", "2026-11-21", "Stranglethorn Vale", "Tyrael and Swaggu Beef on watch"],
    ["harbor", "2026-11-20", "Booty Bay", "A night on the docks"],
    ["camp", "2026-11-20", "Stranglethorn Vale", "Camp in the jungle"]
];
