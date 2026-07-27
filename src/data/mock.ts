export type MapMarker = {
  id: string;
  name: string;
  category: "Heists" | "Collectibles" | "Easter Eggs" | "Businesses";
  x: number; // 0-100
  y: number; // 0-100
  description: string;
};

export const MAP_MARKERS: MapMarker[] = [
  { id: "m1", name: "Pacific Standard Bank", category: "Heists", x: 32, y: 48, description: "The classic finale heist location in downtown Los Santos." },
  { id: "m2", name: "Humane Labs", category: "Heists", x: 78, y: 22, description: "Remote research facility used in the Humane Labs Raid." },
  { id: "m3", name: "Fleeca Bank – Hawick", category: "Heists", x: 46, y: 40, description: "One of six Fleeca banks for the tutorial heist series." },
  { id: "m4", name: "Spaceship Part #12", category: "Collectibles", x: 62, y: 71, description: "Hidden under the Vinewood sign scaffolding." },
  { id: "m5", name: "Letter Scrap – Vespucci", category: "Collectibles", x: 22, y: 66, description: "Blown against the pier fence at Vespucci Beach." },
  { id: "m6", name: "Peyote Plant – Chiliad", category: "Collectibles", x: 58, y: 8, description: "On a rock ledge near the cable car station." },
  { id: "m7", name: "Ghost of Mount Gordo", category: "Easter Eggs", x: 88, y: 30, description: "Appears between 23:00 and 00:00 on Mount Gordo." },
  { id: "m8", name: "UFO – Fort Zancudo", category: "Easter Eggs", x: 40, y: 20, description: "Hovers above the base at 100% story completion, 3AM." },
  { id: "m9", name: "Bigfoot Sighting", category: "Easter Eggs", x: 52, y: 14, description: "Rare Sasquatch sighting deep in the Raton Canyon woods." },
  { id: "m10", name: "Ammu-Nation – Downtown", category: "Businesses", x: 44, y: 52, description: "Firearms and body armor. Members get 10% off." },
  { id: "m11", name: "Los Santos Customs", category: "Businesses", x: 36, y: 58, description: "Full vehicle customization and respray shop." },
  { id: "m12", name: "Maze Bank Arena", category: "Businesses", x: 30, y: 78, description: "Arena War events and merch stand." },
];

export type Streamer = {
  user_id: string;
  name: string;
  platform: "twitch" | "kick";
  channel_link: string;
  avatar_url: string;
  is_live: boolean;
  viewer_count: number;
  follower_count: number | null;
  description: string;
  socials: string[];
  featured: boolean;
};

const AV = (seed: string) => `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=1a1a2e,2d1b3d,ff4d8b,7a1f9a`;

export const STREAMERS: Streamer[] = [
  { user_id: "s1", name: "NeonTrevor", platform: "twitch", channel_link: "https://twitch.tv/neontrevor", avatar_url: AV("NeonTrevor"), is_live: true, viewer_count: 12480, follower_count: 421000, description: "Heist speedruns and NoPixel RP.", socials: ["twitter","youtube"], featured: true },
  { user_id: "s2", name: "VinewoodVex", platform: "kick", channel_link: "https://kick.com/vinewoodvex", avatar_url: AV("VinewoodVex"), is_live: true, viewer_count: 8210, follower_count: 189000, description: "Roleplay & story mode deep dives.", socials: ["twitter","discord"], featured: true },
  { user_id: "s3", name: "GrovesideKing", platform: "twitch", channel_link: "https://twitch.tv/grovesideking", avatar_url: AV("GrovesideKing"), is_live: false, viewer_count: 0, follower_count: 96000, description: "Classic GTA nostalgia streams.", socials: ["youtube"], featured: false },
  { user_id: "s4", name: "SanAndreasCorp", platform: "twitch", channel_link: "#", avatar_url: AV("SanAndreas"), is_live: true, viewer_count: 3120, follower_count: 54000, description: "Business tycoons and CEO gameplay.", socials: [], featured: false },
  { user_id: "s5", name: "MerryweatherMax", platform: "kick", channel_link: "#", avatar_url: AV("Max"), is_live: false, viewer_count: 0, follower_count: 33000, description: "PvP montages, contract missions.", socials: ["twitter"], featured: false },
  { user_id: "s6", name: "PaletoPrincess", platform: "twitch", channel_link: "#", avatar_url: AV("Paleto"), is_live: true, viewer_count: 5540, follower_count: 210000, description: "Cozy RP roleplay in Paleto Bay.", socials: ["youtube","twitter"], featured: false },
  { user_id: "s7", name: "MazeBankMogul", platform: "twitch", channel_link: "#", avatar_url: AV("Mogul"), is_live: false, viewer_count: 0, follower_count: 78000, description: "Money-making guides & grind sessions.", socials: [], featured: false },
  { user_id: "s8", name: "ChiliadWitch", platform: "kick", channel_link: "#", avatar_url: AV("Chiliad"), is_live: true, viewer_count: 1780, follower_count: 44000, description: "Easter eggs, mysteries, UFOs.", socials: ["discord"], featured: false },
  { user_id: "s9", name: "VespucciVibes", platform: "twitch", channel_link: "#", avatar_url: AV("Vespucci"), is_live: true, viewer_count: 940, follower_count: 22000, description: "Chill cruises & photo mode.", socials: [], featured: false },
];

export type Guide = {
  slug: string;
  title: string;
  category: "Missions" | "Heists" | "Money-Making" | "Vehicles" | "Beginner Tips";
  description: string;
  thumbnail: string;
  body: string[];
};

export const GUIDES: Guide[] = [
  { slug: "cayo-perico-solo", title: "Cayo Perico Solo Heist — Full Walkthrough", category: "Heists", description: "Every scope, prep, and finale route for the highest-paying solo heist.", thumbnail: "https://images.unsplash.com/photo-1518709414768-a88981a4515d?w=800&auto=format&fit=crop", body: [
    "The Cayo Perico Heist is the first heist that can be completed entirely solo.",
    "Start by scoping the island. Photograph all secondary loot targets, the main compound, and at least one entry point.",
    "The most flexible approach uses the Kosatka submarine drop and the drainage pipe entry, letting you complete the entire finale in stealth.",
    "Bring an armored Kosatka Sparrow for the escape phase to shave minutes off your run.",
  ]},
  { slug: "beginner-money-guide", title: "The Best Way to Make Money as a New Player", category: "Money-Making", description: "From your first $10k to owning your first business.", thumbnail: "https://images.unsplash.com/photo-1601987177651-8edfe6c20009?w=800&auto=format&fit=crop", body: [
    "Complete the intro missions to unlock Freemode.",
    "Run Contact Missions from Gerald and Simeon until you can afford a low-end apartment.",
    "Once you have $1.5M, buy a Nightclub — it's the best passive income for new players.",
  ]},
  { slug: "top-supercars-2026", title: "Top 5 Supercars for Race Wins", category: "Vehicles", description: "Ranked by lap time, handling, and price-to-performance.", thumbnail: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop", body: [
    "Speed alone doesn't win races — traction and cornering do.",
    "For most tracks, the Ocelot Pariah remains untouchable in top speed.",
    "For technical circuits, consider the Emerus for stable cornering.",
  ]},
  { slug: "diamond-casino-heist", title: "Diamond Casino Heist — Big Con Guide", category: "Heists", description: "The most reliable, low-stress finale approach for max payout.", thumbnail: "https://images.unsplash.com/photo-1518895312237-a9e23508077d?w=800&auto=format&fit=crop", body: [
    "Big Con with the Gruppe Sechs disguise is the beginner-friendly path.",
    "Diamonds are only available during special events — otherwise, target gold.",
    "Take out the vault door hackers and roof gunners during scope prep.",
  ]},
  { slug: "story-mode-100-percent", title: "Story Mode 100% Completion Checklist", category: "Missions", description: "Every mission, hobby, side task, and stunt jump you need.", thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop", body: [
    "100% completion unlocks the Kraken submarine and other secrets.",
    "Focus on stunt jumps first — they're the most tedious to backtrack.",
    "Complete every Strangers & Freaks arc; a few unlock only under specific conditions.",
  ]},
  { slug: "controls-and-hud-tips", title: "Essential HUD & Control Tweaks for New Players", category: "Beginner Tips", description: "Fix the defaults that are silently costing you fights.", thumbnail: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800&auto=format&fit=crop", body: [
    "Turn off auto-aim in Freemode settings.",
    "Enable first-person cover for tighter engagements.",
    "Bind snacks and armor to the interaction menu for one-tap use.",
  ]},
  { slug: "nightclub-passive-income", title: "Nightclub Passive Income Setup", category: "Money-Making", description: "Set-and-forget businesses that earn while you're offline.", thumbnail: "https://images.unsplash.com/photo-1571266028243-e4bb35f9c0f6?w=800&auto=format&fit=crop", body: [
    "Buy the cheapest nightclub and upgrade equipment first.",
    "Assign warehouse technicians to Sporting Goods and Cash Creation.",
    "Sell only when your warehouse is at least 70% full to maximize per-run payout.",
  ]},
  { slug: "flight-school-gold", title: "Flight School — Gold Medal Guide", category: "Missions", description: "Every flight school lesson broken down for gold.", thumbnail: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&auto=format&fit=crop", body: [
    "Use the plane's trim to shave seconds on time-based lessons.",
    "For the helicopter course, cut corners aggressively — the boundaries are generous.",
    "Practice landings in Freemode; they're weighted heavily in the final exam.",
  ]},
];

export type Vehicle = {
  slug: string;
  name: string;
  class: "Sports" | "Super" | "Motorcycles" | "SUVs" | "Muscle" | "Sedans";
  speed: number;       // 0-100
  acceleration: number;
  handling: number;
  braking: number;
  price: number;
  thumbnail: string;
  description: string;
};

const V = (seed: string) => `https://picsum.photos/seed/${seed}/800/450`;

export const VEHICLES: Vehicle[] = [
  { slug: "ocelot-pariah", name: "Ocelot Pariah", class: "Sports", speed: 96, acceleration: 78, handling: 82, braking: 70, price: 1420000, thumbnail: V("pariah"), description: "The undisputed top-speed king of the Sports class." },
  { slug: "pfister-811", name: "Pfister 811", class: "Super", speed: 94, acceleration: 82, handling: 78, braking: 72, price: 1135000, thumbnail: V("pfister"), description: "Sleek, ludicrously fast supercar with a wide power band." },
  { slug: "progen-emerus", name: "Progen Emerus", class: "Super", speed: 88, acceleration: 88, handling: 92, braking: 82, price: 2750000, thumbnail: V("emerus"), description: "Technical circuit weapon with race-tuned cornering." },
  { slug: "grotti-x80", name: "Grotti X80 Proto", class: "Super", speed: 90, acceleration: 90, handling: 85, braking: 78, price: 2700000, thumbnail: V("x80"), description: "Iconic prototype with knife-edge design." },
  { slug: "bati-801", name: "Bati 801", class: "Motorcycles", speed: 92, acceleration: 96, handling: 78, braking: 60, price: 15000, thumbnail: V("bati"), description: "Nimble, cheap, and dangerously quick off the line." },
  { slug: "shitzu-hakuchou", name: "Shitzu Hakuchou", class: "Motorcycles", speed: 95, acceleration: 92, handling: 74, braking: 62, price: 82000, thumbnail: V("hakuchou"), description: "Top-tier sports bike; hard to beat in straights." },
  { slug: "karin-rebel", name: "Karin Rebel", class: "SUVs", speed: 70, acceleration: 60, handling: 68, braking: 65, price: 27000, thumbnail: V("rebel"), description: "Off-road workhorse that thrives in the dirt." },
  { slug: "benefactor-xls", name: "Benefactor XLS", class: "SUVs", speed: 78, acceleration: 65, handling: 70, braking: 68, price: 253000, thumbnail: V("xls"), description: "Armored SUV — a favorite for CEO work." },
  { slug: "bravado-buffalo-s", name: "Bravado Buffalo S", class: "Muscle", speed: 82, acceleration: 72, handling: 74, braking: 65, price: 96000, thumbnail: V("buffalo"), description: "Cheap, cheerful, and surprisingly quick." },
  { slug: "declasse-vigero", name: "Declasse Vigero", class: "Muscle", speed: 79, acceleration: 75, handling: 68, braking: 62, price: 21000, thumbnail: V("vigero"), description: "Classic muscle silhouette with punchy acceleration." },
  { slug: "obey-tailgater", name: "Obey Tailgater", class: "Sedans", speed: 80, acceleration: 74, handling: 76, braking: 68, price: 45000, thumbnail: V("tailgater"), description: "Executive sedan with sporty handling upgrades." },
  { slug: "ubermacht-oracle", name: "Ubermacht Oracle", class: "Sedans", speed: 76, acceleration: 68, handling: 70, braking: 64, price: 82000, thumbnail: V("oracle"), description: "Luxury cruiser with above-average top speed." },
];
