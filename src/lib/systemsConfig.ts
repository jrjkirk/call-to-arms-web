/**
 * Fetches per-system signup config (vibes/points/scenarios) from the
 * backend's GET /systems, cached for the lifetime of the page load.
 * Falls back to today's hardcoded values if the fetch fails, so signup
 * forms don't break when the backend is unreachable.
 */
import { PUBLIC_API_URL } from '$env/static/public';

export type SystemConfig = {
    slug: string;
    name: string;
    legacy_system_name: string;
    uses_points: boolean;
    default_points: number;
    max_points: number;
    vibe_options: string[];
    default_vibe: string;
    uses_scenarios: boolean;
    scenario_options: string[];
    default_scenario: string;
    allows_demo: boolean;
    /** Whether this system offers the "I can be on standby" checkbox. Served
     *  club-resolved, like the rest of the form config. */
    uses_standby: boolean;
    // Whether this system runs a league (ELO ladder + results). Drives which
    // systems the league UI surfaces — replaces the hardcoded
    // 'The Old World' league checks.
    has_league: boolean;
    // System *rules*, owned by backend code (call-to-arms-api systems/ modules)
    // and served by GET /systems. The values below in FALLBACK_SYSTEMS_CONFIG
    // are only the offline safety-net copy — same role as the vibe/points
    // fallbacks above — not a second editable source of truth.
    faction_list: string[];
    // Grouped factions (e.g. Middle Earth's Good/Evil), for optgroup dropdowns.
    // null for systems with a flat list — callers fall back to faction_list.
    faction_groups?: { label: string; factions: string[] }[] | null;
    icon_folder: string;
    /** An uploaded logo, when a platform admin has set one. Null leaves the
     *  system on its committed /logos/<slug>.png, which is where all six
     *  original systems still live. */
    logo_url?: string | null;
    /** When this club's session starts, or null if they haven't set one.
     *  Club-scoped: absent from the unscoped catalogue. Drives the signup
     *  form's default arrival time. */
    session_start_time?: string | null;
    /** The system's own extra checkboxes (Infinity's "Prefer a no team-ops
     *  game"), as this club runs it. A signup sends the ticked keys. */
    signup_flags?: SignupFlag[];
};

export type SignupFlag = { key: string; label: string };

export const FALLBACK_SYSTEMS_CONFIG: SystemConfig[] = [
    {
        slug: 'tow',
        name: 'The Old World',
        legacy_system_name: 'The Old World',
        uses_points: true,
        default_points: 2000,
        max_points: 10000,
        vibe_options: ['Casual', 'Competitive', 'Intro', 'Open'],
        default_vibe: 'Casual',
        uses_scenarios: true,
        scenario_options: ['Open Battle', 'Weekly Scenario'],
        default_scenario: 'Open Battle',
        allows_demo: true,
        uses_standby: true,
        has_league: true,
        faction_list: [
            'Empire of Man', 'Dwarfen Mountain Holds', 'Kingdom of Bretonnia',
            'Wood Elf Realms', 'High Elf Realms', 'Orc & Goblin Tribes',
            'Warriors of Chaos', 'Beastmen Brayherds', 'Tomb Kings of Khemri',
            'Skaven', 'Ogre Kingdoms', 'Lizardmen', 'Chaos Dwarfs', 'Dark Elves',
            'Daemons of Chaos', 'Vampire Counts', 'Grand Cathay', 'Renegade Crowns'
        ],
        icon_folder: 'TOW'
    },
    {
        slug: 'hh',
        name: 'The Horus Heresy',
        legacy_system_name: 'The Horus Heresy',
        uses_points: true,
        default_points: 3000,
        max_points: 10000,
        vibe_options: ['Standard', 'Intro'],
        default_vibe: 'Standard',
        uses_scenarios: false,
        scenario_options: [],
        default_scenario: '',
        allows_demo: true,
        uses_standby: false,
        has_league: false,
        faction_list: [
            'I - Dark Angels',
            "III - Emperor's Children",
            'IV - Iron Warriors',
            'V - White Scars',
            'VI - Space Wolves',
            'VII - Imperial Fists',
            'VIII - Night Lords',
            'IX - Blood Angels',
            'X - Iron Hands',
            'XII - World Eaters',
            'XIII - Ultramarines',
            'XIV - Death Guard',
            'XV - Thousand Sons',
            'XVI - Sons of Horus',
            'XVII - Word Bearers',
            'XVIII - Salamanders',
            'XIX - Raven Guard',
            'XX - Alpha Legion',
            'Anathema Psykana',
            'Legio Custodes',
            'Mechanicum',
            'Questoris Familia',
            'Solar Auxilia'
        ],
        icon_folder: 'HH'
    },
    {
        slug: 'kt',
        name: 'Kill Team',
        legacy_system_name: 'Kill Team',
        uses_points: false,
        default_points: 0,
        max_points: 10000,
        // Kill Team offers Standard + Intro. All three signup/admin surfaces
        // now read this from the catalogue (no per-surface hardcoding), so
        // this fallback must match the live catalogue row. Intro here is a
        // signup label only — KT has no intro pre-pass (has_intro_prepass is
        // false), so the matcher is unaffected.
        vibe_options: ['Standard', 'Intro'],
        default_vibe: 'Standard',
        uses_scenarios: false,
        scenario_options: [],
        default_scenario: '',
        allows_demo: false,
        uses_standby: false,
        has_league: false,
        faction_list: [
            'Angels Of Death', 'Battleclade', 'Blades Of Khaine', 'Blooded',
            'Brood Brothers', 'Canoptek Circle', 'Celestian Insidiants', 'Chaos Cult',
            'Corsair Voidscarred', 'Death Korps', 'Deathwatch', 'Elucidian Starstriders',
            'Exaction Squad', 'Farstalker Kinband', 'Fellgor Ravagers', 'Gellerpox Infected',
            'Goremongers', 'Hand Of The Archon', 'Hearthkyn Salvagers', 'Hernkyn Yaegirs',
            'Hierotek Circle', 'Hunter Clade', 'Imperial Navy Breachers', 'Inquisitorial Agents',
            'Kasrkin', 'Kommandos', 'Legionaries', 'Mandrakes', 'Murderwing', 'Nemesis Claw',
            'Novitiates', 'Pathfinders', 'Phobos Strike Team', 'Plague Marines', 'Ratlings',
            'Raveners', 'Sanctifiers', 'Scout Squad', 'Strike Force Variel', 'Tempestus Aquilon',
            'Vespid Stingwings', 'Void-Dancer Troupe', 'Warp Coven', 'Wolf Scouts',
            'Wrecka Krew', 'Wyrmblade', 'XV26 Stealth Battlesuits', 'Unlisted Kill Team'
        ],
        icon_folder: 'KT'
    },
    {
        slug: 'aos',
        name: 'Age of Sigmar',
        legacy_system_name: 'Age of Sigmar',
        uses_points: true,
        default_points: 2000,
        max_points: 5000,
        vibe_options: ['Casual', 'Competitive'],
        default_vibe: 'Casual',
        uses_scenarios: false,
        scenario_options: [],
        default_scenario: '',
        allows_demo: true,
        uses_standby: false,
        has_league: false,
        faction_list: [
            'Cities of Sigmar', 'Daughters of Khaine', 'Fyreslayers',
            'Idoneth Deepkin', 'Kharadron Overlords', 'Lumineth Realm-lords',
            'Seraphon', 'Stormcast Eternals', 'Sylvaneth',
            'Blades of Khorne', 'Disciples of Tzeentch', 'Hedonites of Slaanesh',
            'Helsmiths of Hashut', 'Maggotkin of Nurgle', 'Skaven',
            'Slaves to Darkness',
            'Flesh-eater Courts', 'Nighthaunt', 'Ossiarch Bonereapers',
            'Soulblight Gravelords',
            'Gloomspite Gitz', 'Ironjawz', 'Kruleboyz', 'Ogor Mawtribes',
            'Sons of Behemat'
        ],
        icon_folder: 'AOS'
    },
    {
        slug: '40k',
        name: 'Warhammer 40,000',
        legacy_system_name: 'Warhammer 40,000',
        uses_points: true,
        default_points: 2000,
        max_points: 3000,
        vibe_options: ['Casual', 'Competitive'],
        default_vibe: 'Casual',
        uses_scenarios: false,
        scenario_options: [],
        default_scenario: '',
        allows_demo: true,
        uses_standby: false,
        has_league: false,
        faction_list: [
            'Adepta Sororitas', 'Adeptus Custodes', 'Adeptus Mechanicus',
            'Adeptus Titanicus', 'Astra Militarum', 'Agents of the Imperium',
            'Imperial Knights',
            'Chaos Daemons', 'Chaos Knights', 'Chaos Space Marines', 'Death Guard',
            "Emperor's Children", 'Iron Warriors', 'Red Corsairs', 'Thousand Sons',
            'Titanicus Traitoris', 'World Eaters',
            'Black Templars', 'Blood Angels', 'Dark Angels', 'Deathwatch',
            'Grey Knights', 'Imperial Fists', 'Iron Hands', 'Raven Guard',
            'Salamanders', 'Space Wolves', 'Ultramarines', 'White Scars',
            'Aeldari', 'Drukhari', 'Genestealer Cults', 'Leagues of Votann',
            'Necrons', 'Orks', "T'au Empire", 'Tyranids'
        ],
        icon_folder: '40K'
    },
    {
        // Middle Earth has ~95 army lists (grouped Good/Evil) — the full set is
        // served live from GET /systems (the system's DB row); this offline
        // net only needs the system to exist with its points/vibe config.
        slug: 'mesbg',
        name: 'Middle Earth',
        legacy_system_name: 'Middle Earth',
        uses_points: true,
        default_points: 700,
        max_points: 1500,
        vibe_options: ['Casual', 'Competitive'],
        default_vibe: 'Casual',
        uses_scenarios: false,
        scenario_options: [],
        default_scenario: '',
        allows_demo: true,
        uses_standby: false,
        has_league: false,
        faction_list: [],
        faction_groups: null,
        icon_folder: 'MESBG'
    }
];

// The backend stores fields not relevant to a system as null (e.g. KT's
// default_points/max_points, HH/KT's scenario_options/default_scenario) —
// normalize those to the same "unused but harmless" values our own fallback
// uses, so consumers never have to null-check.
function normalize(raw: any): SystemConfig {
    return {
        slug: raw.slug,
        name: raw.name,
        legacy_system_name: raw.legacy_system_name,
        uses_points: !!raw.uses_points,
        default_points: raw.default_points ?? 0,
        max_points: raw.max_points ?? 10000,
        vibe_options: raw.vibe_options ?? [],
        default_vibe: raw.default_vibe ?? '',
        uses_scenarios: !!raw.uses_scenarios,
        scenario_options: raw.scenario_options ?? [],
        default_scenario: raw.default_scenario ?? '',
        allows_demo: !!raw.allows_demo,
        uses_standby: !!raw.uses_standby,
        has_league: !!raw.has_league,
        faction_list: raw.faction_list ?? [],
        faction_groups: raw.faction_groups ?? null,
        icon_folder: raw.icon_folder ?? '',
        logo_url: raw.logo_url ?? null,
        session_start_time: raw.session_start_time ?? null,
        signup_flags: raw.signup_flags ?? []
    };
}

/** Grouped factions for a system (Good/Evil optgroups), or null if it uses a
 *  flat list — in which case callers render faction_list directly. */
export function factionGroupsFor(
    systemsConfig: SystemConfig[],
    legacySystemName: string
): { label: string; factions: string[] }[] | null {
    return configFor(systemsConfig, legacySystemName).faction_groups ?? null;
}

/** A system's logo: the uploaded one if a platform admin has set it,
 *  otherwise the committed /logos/<slug>.png.
 *
 *  That order matters. The six original systems have no upload and keep
 *  serving their committed file exactly as before; a system added through the
 *  admin UI has no committed file and would otherwise show a broken image.
 *  Uploading also lets a logo be replaced without a deploy.
 *
 *  Defaults to the offline fallback config for pages that don't load the full
 *  catalogue — those only ever ask about the six, which have committed files. */
export function systemLogoUrl(
    legacySystemName: string,
    systemsConfig: SystemConfig[] = FALLBACK_SYSTEMS_CONFIG
): string | null {
    const cfg = configFor(systemsConfig, legacySystemName);
    // No slug means configFor did not recognise the system (see
    // unknownSystem). Returning `/logos/.png` there would 404, and returning
    // some other system's logo is the bug this replaced — so return nothing
    // and let the caller render the system's name instead.
    // Only the six systems with a file in static/logos have one to fall back
    // on. Any other system without an upload (Infinity, until one goes up)
    // gets null, and so its name, instead of a broken image.
    if (cfg.logo_url) return cfg.logo_url;
    return COMMITTED_LOGOS.has(cfg.slug) ? `/logos/${cfg.slug}.png` : null;
}

const COMMITTED_LOGOS = new Set(['40k', 'aos', 'hh', 'kt', 'mesbg', 'tow']);

/** Systems that run a league, in catalogue order. `has_league` reflects the
 *  caller's own club's ClubSystem.league_enabled when systemsConfig came from
 *  a club-scoped fetch (getSystemsConfig(club) / GET /systems/mine) — a club
 *  can now run more than one system's league, so callers should show ALL of
 *  these (e.g. the /leagues system-picker), not just take the first one. */
export function leagueSystems(systemsConfig: SystemConfig[]): SystemConfig[] {
    return systemsConfig.filter((c) => c.has_league);
}

const cachedByClub: Record<string, Promise<SystemConfig[]>> = {};

/** Fetches once per (club) per page load; later callers get the cached promise.
 *  Pass a club slug to get that club's vibe overrides (GET /systems?club=…);
 *  omit it for the global catalogue defaults. */
export function getSystemsConfig(club?: string): Promise<SystemConfig[]> {
    const key = club ?? '';
    if (!cachedByClub[key]) {
        const url = club
            ? `${PUBLIC_API_URL}/systems?club=${encodeURIComponent(club)}`
            : `${PUBLIC_API_URL}/systems`;
        cachedByClub[key] = fetch(url)
            .then((r) => {
                if (!r.ok) throw new Error(`GET /systems failed: ${r.status}`);
                return r.json();
            })
            .then((rows: any[]) => rows.map(normalize))
            .catch(() => FALLBACK_SYSTEMS_CONFIG);
    }
    return cachedByClub[key];
}

/** A stand-in for a system this build has never heard of.
 *
 *  Every field is deliberately empty or neutral. The old last resort here was
 *  `FALLBACK_SYSTEMS_CONFIG[0]` — The Old World — which meant an unknown
 *  system did not fail, it silently impersonated another one: a brand-new
 *  system authored in the platform admin UI showed the Old World logo on its
 *  tab, offered Skaven and Empire of Man in its faction dropdown, defaulted to
 *  2000 points and asked for a scenario preference. Nothing looked broken, so
 *  nothing got reported as broken.
 *
 *  There is always a window in which this can be hit: the tab row comes from
 *  GET /systems/mine (authenticated, uncached) while the config comes from GET
 *  /systems (public, `max-age=60, stale-while-revalidate=300`), so for a few
 *  minutes after a system is created a browser can legitimately hold a tab the
 *  catalogue response does not mention. An empty form for a moment is honest;
 *  another system's form is not. */
function unknownSystem(legacySystemName: string): SystemConfig {
    return {
        slug: '',
        name: legacySystemName,
        legacy_system_name: legacySystemName,
        uses_points: false,
        default_points: 0,
        max_points: 10000,
        vibe_options: [],
        default_vibe: '',
        uses_scenarios: false,
        scenario_options: [],
        default_scenario: '',
        allows_demo: false,
        uses_standby: false,
        has_league: false,
        faction_list: [],
        faction_groups: null,
        icon_folder: '',
        logo_url: null
    };
}

export function configFor(systemsConfig: SystemConfig[], legacySystemName: string): SystemConfig {
    return (
        systemsConfig.find((c) => c.legacy_system_name === legacySystemName) ??
        FALLBACK_SYSTEMS_CONFIG.find((c) => c.legacy_system_name === legacySystemName) ??
        unknownSystem(legacySystemName)
    );
}

// The backend doesn't guarantee vibe_options order (observed alphabetical,
// e.g. HH comes back ["Intro", "Standard"]) but the UI has an established
// display order (common option first). Sort by this canonical order;
// anything not listed here sorts after, alphabetically, so a future new
// option still shows up instead of being silently dropped.
const VIBE_DISPLAY_ORDER = ['Casual', 'Competitive', 'Standard', 'Intro', 'Open'];

// The platform-level canonical vibe palette. Vibe configuration (platform
// catalogue + per-club) is chosen from this fixed set — never free text — so
// the special-meaning vibes can't be mistyped. `Intro` (drives the pairing
// intro pre-pass) and `Standard` (baseline) are protected members that always
// appear in the palette.
// "Open" was "Either" until 2026-08-28 — it has to read on its own next to a
// checkbox, and "Either" answers a question the label doesn't ask. The API
// normalises the old stored value on every read (signups.OLD_VIBE_ALIASES), so
// nothing here needs to know about it.
export const CANONICAL_VIBES = ['Casual', 'Competitive', 'Standard', 'Intro', 'Open'];
export const PROTECTED_VIBES = ['Intro', 'Standard'];

export function sortVibeOptions(options: string[]): string[] {
    return [...options].sort((a, b) => {
        const ia = VIBE_DISPLAY_ORDER.indexOf(a);
        const ib = VIBE_DISPLAY_ORDER.indexOf(b);
        if (ia === -1 && ib === -1) return a.localeCompare(b);
        if (ia === -1) return 1;
        if (ib === -1) return -1;
        return ia - ib;
    });
}

// Small per-system derivations shared by the signup, admin, and prearranged
// forms. Previously each screen re-derived these from configFor() inline (or
// as its own local helper), which meant a change to how vibe order or the
// points flag is computed had to be made in several places. Keep them here.

/** A system's vibe options, sorted into canonical display order. */
export function vibeOptionsFor(systemsConfig: SystemConfig[], legacySystemName: string): string[] {
    return sortVibeOptions(configFor(systemsConfig, legacySystemName).vibe_options);
}

/** Whether a system is points-based (i.e. show the army-points field). */
export function usesPoints(systemsConfig: SystemConfig[], legacySystemName: string): boolean {
    return configFor(systemsConfig, legacySystemName).uses_points;
}

/** A system's default vibe, with safe fallbacks for the pre-fetch / empty
 *  case (backend default_vibe → first sorted option → 'Casual'). */
export function defaultVibeFor(systemsConfig: SystemConfig[], legacySystemName: string): string {
    const entry = configFor(systemsConfig, legacySystemName);
    return entry.default_vibe || sortVibeOptions(entry.vibe_options)[0] || 'Casual';
}
