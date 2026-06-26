// Lycohism 網站資料層。
// 所有內容整理自 repo 文件（README.zh-TW / docs/FEATURES.zh-TW / docs/TUTORIAL.zh-TW
// / src/main/resources/*.yml）。請勿在此發明文件以外的功能。
// 英文欄位預留結構，本次先以繁中為主，缺值時 UI fallback 到中文。

export const site = {
  name: "Lycohism",
  version: "v1.0.0-BETA",
  tagline: "原版生存，多了一層會回應你的自然魔法",
  subtitle:
    "Lycohism 是一個 Paper 伺服器端插件。不用裝客戶端 Mod，只要照常砍樹、挖礦、蓋家，就會慢慢遇見晨露、雨息、月露、風痕、地脈砂，並把它們轉化成工具、設施、輝能網路與遠征進度。",
  description:
    "Lycohism 是 Minecraft Paper 伺服器端生存擴充。不用客戶端 Mod，在原版生存中加入自然現象、生活工具、基地成長、日月輝能、遠征與 BOSS。",
  alphaNote: "目前是 BETA，核心功能已穩定，細節仍持續調整。",
} as const;

export const siteEn = {
  tagline: "Natural magic layered on vanilla survival",
  subtitle:
    "Lycohism is a Paper server-side plugin. No client mods needed — just chop wood, mine, and build as usual, and you will slowly encounter morning dew, rain breath, moon dew, wind traces, and leyline sand, transforming them into tools, facilities, radiance networks, and expedition milestones.",
  description:
    "Lycohism is a Minecraft Paper server-side survival expansion. No client mods needed — adds natural phenomena, life tools, base growth, solar/lunar radiance, expeditions, and bosses to vanilla survival.",
  alphaNote: "Now in BETA — core features are stable, details still being refined.",
} as const;

export const links = {
  github: "https://github.com/TinyYana/lycohism",
  releases: "https://github.com/TinyYana/lycohism/releases",
  website: "https://tinyyana.com",
} as const;

// ── 核心賣點（首頁）─────────────────────────────────────────────
export type SellingPoint = {
  icon: string;
  title: string;
  body: string;
  titleEn: string;
  bodyEn: string;
};
export const sellingPoints: SellingPoint[] = [
  {
    icon: "server",
    title: "純伺服器端",
    body: "只需要 Paper 伺服器，玩家不用安裝客戶端 mod。",
    titleEn: "Server-Side Only",
    bodyEn: "Requires only a Paper server. No client mods for players.",
  },
  {
    icon: "dew",
    title: "自然現象採集",
    body: "清晨、雨天、滿月、高山、洞窟都會回應不同素材。",
    titleEn: "Natural Phenomena",
    bodyEn:
      "Dawn, rain, full moon, highlands, and caves each yield unique materials.",
  },
  {
    icon: "tools",
    title: "生活工具與基地成長",
    body: "把素材做成露光瓶、石工槌、月紗袋，也能修復工房、書房、溫室。",
    titleEn: "Tools & Base Growth",
    bodyEn:
      "Craft dew lanterns, stonework hammers, and moon pouches. Restore your Workshop, Study, and Greenhouse.",
  },
  {
    icon: "radiance",
    title: "日月輝能與遠征",
    body: "蓄積日輝與月輝，建立輝能核心，前往雨後森林、永夜荒原、潮汐深淵與暮蝕之境。",
    titleEn: "Radiance & Expeditions",
    bodyEn:
      "Accumulate solar and lunar radiance, build a Radiance Nexus, and venture into four unique expedition worlds.",
  },
];

// ── 核心循環 ────────────────────────────────────────────────────────
export const coreLoop: string[] = [
  "觀察自然",
  "採集現象",
  "製作工具",
  "修復設施",
  "建立輝能網路",
  "遠征",
  "挑戰 BOSS",
  "升級基地",
];
export const coreLoopEn: string[] = [
  "Observe",
  "Collect",
  "Craft",
  "Restore",
  "Build Radiance",
  "Expedition",
  "BOSS",
  "Upgrade",
];

// ── 玩法截圖區（placeholder 卡）─────────────────────────────────────
// file: public/screenshots/ 下的實際檔名；補圖或換圖時改這裡即可。
export type Shot = {
  id: string;
  title: string;
  titleEn: string;
  tone: string;
  file: string;
};
export const screenshots: Shot[] = [
  {
    id: "phenomena",
    title: "自然現象",
    titleEn: "Natural Phenomena",
    tone: "dew",
    file: "Phenomena_01.webp",
  },
  {
    id: "workshop",
    title: "工房 GUI",
    titleEn: "Workshop GUI",
    tone: "stone",
    file: "workshop.png",
  },
  {
    id: "tuning",
    title: "調律之路",
    titleEn: "Tuning Path",
    tone: "moss",
    file: "Tuning_Path.webp",
  },
  {
    id: "nexus",
    title: "輝能核心",
    titleEn: "Radiance Nexus",
    tone: "sun",
    file: "energy_nexus_and_sun_tower.webp",
  },
  {
    id: "expedition",
    title: "遠征世界",
    titleEn: "Expedition World",
    tone: "tidal",
    file: "Expedition_01.webp",
  },
  {
    id: "boss",
    title: "BOSS 戰",
    titleEn: "BOSS Fight",
    tone: "eclipse",
    file: "lycohism_boss_01.webp",
  },
];

// ── 功能導覽摘要（首頁）─────────────────────────────────────────────
export type FeatureSummary = {
  title: string;
  body: string;
  titleEn: string;
  bodyEn: string;
};
export const featureSummary: FeatureSummary[] = [
  {
    title: "自然現象",
    body: "會回應時間、天氣、月相、地點的掉落物。對的時間、對的地點做對的事，現象才會冒出來。",
    titleEn: "Natural Phenomena",
    bodyEn:
      "Drops that respond to time, weather, moon phase, and location. The right place at the right time.",
  },
  {
    title: "生活工具",
    body: "露光瓶、石工槌、風標、月紗袋等十幾件，都在工房／書房／溫室裡製作。",
    titleEn: "Life Tools",
    bodyEn:
      "A dozen tools — dew lanterns, stonework hammers, wind vanes, moon pouches — crafted at your facilities.",
  },
  {
    title: "三大設施",
    body: "工房、書房、溫室，每位玩家獨立等級，可一路修復、升級到 Lv3。",
    titleEn: "Three Facilities",
    bodyEn:
      "Workshop, Study, and Greenhouse — each player has their own level, upgradeable to Lv3.",
  },
  {
    title: "輝能網路",
    body: "站在天空下蓄日輝與月輝，由塔產能、中繼器接力、核心儲存。",
    titleEn: "Radiance Network",
    bodyEn:
      "Stand under open sky to accumulate solar and lunar radiance. Towers generate, relays transmit, nexus stores.",
  },
  {
    title: "自動化機器",
    body: "自動調律機、育苗機、現象凝縮台，耗輝能讓基地接手加工。",
    titleEn: "Automation",
    bodyEn:
      "Auto-tuner, seedling machine, and phenomenon condenser — radiance-powered base automation.",
  },
  {
    title: "遠征與 BOSS",
    body: "前往四個獨立遠征世界，最後在暮蝕之境挑戰蝕影守望者。",
    titleEn: "Expeditions & Bosses",
    bodyEn:
      "Four independent expedition worlds, culminating in the Eclipse Realm where the Eclipse Watcher awaits.",
  },
  {
    title: "調律之路",
    body: "對映原版 advancement 的進度線，告訴你下一步，但不會把後面全攤開。",
    titleEn: "Tuning Path",
    bodyEn:
      "A progression line mirroring vanilla advancements — shows your next step without spoiling the rest.",
  },
  {
    title: "世界生成結構",
    body: "主世界與遠征會長出苔生調律壇、露語井、封印祠等地標與寶箱。",
    titleEn: "World Structures",
    bodyEn:
      "Moss-covered tuning altars, dew wells, seal shrines, and other landmarks with loot await discovery.",
  },
];

// ── 自然現象（/features）────────────────────────────────────────────
export type Phenomenon = {
  id: string;
  name: string;
  nameEn: string;
  source: string;
  sourceEn: string;
  use: string;
  useEn: string;
  group: "main" | "nether" | "expedition" | "boss";
};
export const phenomena: Phenomenon[] = [
  {
    id: "morning_dew",
    name: "晨露",
    nameEn: "Morning Dew",
    source: "清晨、植被（草、花）",
    sourceEn: "Dawn, plant cover (grass, flowers)",
    use: "最早的萬用素材，修工房、做初階工具",
    useEn: "Earliest all-purpose material — repair Workshop, craft early tools",
    group: "main",
  },
  {
    id: "rain_breath",
    name: "雨息",
    nameEn: "Rain Breath",
    source: "雨天、水邊",
    sourceEn: "Rainy weather, near water",
    use: "雨紋繃帶、農作滋養",
    useEn: "Rain Bandages, crop nourishment",
    group: "main",
  },
  {
    id: "flower_vein",
    name: "花脈",
    nameEn: "Flower Vein",
    source: "花叢、櫻花林",
    sourceEn: "Flower fields, cherry blossom forests",
    use: "溫室培育、花脈剪",
    useEn: "Greenhouse cultivation, Flower Vein Shears",
    group: "main",
  },
  {
    id: "moon_dew",
    name: "月露",
    nameEn: "Moon Dew",
    source: "夜晚、滿月、高處",
    sourceEn: "Nighttime, full moon, high altitude",
    use: "月相系工具、合成",
    useEn: "Moon-phase tools and crafting",
    group: "main",
  },
  {
    id: "wind_trace",
    name: "風痕",
    nameEn: "Wind Trace",
    source: "山地、高處",
    sourceEn: "Highlands, high altitude",
    use: "風標、星圖羅盤",
    useEn: "Wind Vane, Star Chart Compass",
    group: "main",
  },
  {
    id: "leyline_sand",
    name: "地脈砂",
    nameEn: "Leyline Sand",
    source: "洞窟、深層",
    sourceEn: "Caves, deep layers",
    use: "地脈探針",
    useEn: "Leyline Probe",
    group: "main",
  },
  {
    id: "moss_bloom",
    name: "苔華",
    nameEn: "Moss Bloom",
    source: "雨後森林（遠征）專屬",
    sourceEn: "Rainfall Forest (expedition) exclusive",
    use: "溫室專屬產物、恢復系工具",
    useEn: "Greenhouse exclusive products, restorative tools",
    group: "expedition",
  },
  {
    id: "ember_bloom",
    name: "燼華",
    nameEn: "Ember Bloom",
    source: "地獄採集／怪物掉落",
    sourceEn: "Nether harvesting / mob drops",
    use: "右鍵裂開＝30 秒抗火",
    useEn: "Right-click to crack open = 30s Fire Resistance",
    group: "nether",
  },
  {
    id: "infernal_shard",
    name: "焰輝碎片",
    nameEn: "Infernal Shard",
    source: "地獄怪物掉落，或祭壇提煉",
    sourceEn: "Nether mob drops or altar refinement",
    use: "地獄素材線；後續內容入口",
    useEn: "Nether material line; gateway to later content",
    group: "nether",
  },
  {
    id: "radiant_ore",
    name: "輝脈晶",
    nameEn: "Radiant Crystal",
    source: "地獄、金紋黑石",
    sourceEn: "Nether, gilded blackstone",
    use: "二階工具與祭壇造物核心礦材",
    useEn: "Core material for tier-2 tools and altar crafting",
    group: "nether",
  },
  {
    id: "moon_core",
    name: "月輝核心",
    nameEn: "Lunar Core",
    source: "永夜荒原（遠征）專屬",
    sourceEn: "Moonless Waste (expedition) exclusive",
    use: "輝能之鏡、召喚 BOSS 的一半",
    useEn: "Radiance Mirror, half of BOSS summon",
    group: "expedition",
  },
  {
    id: "sun_core",
    name: "日輝核心",
    nameEn: "Solar Core",
    source: "潮汐深淵（遠征）專屬",
    sourceEn: "Tidal Depths (expedition) exclusive",
    use: "召喚 BOSS 的另一半",
    useEn: "The other half of BOSS summon",
    group: "expedition",
  },
  {
    id: "eclipse_crystal",
    name: "蝕輝結晶",
    nameEn: "Eclipse Crystal",
    source: "蝕影守望者 BOSS 掉落",
    sourceEn: "Eclipse Watcher BOSS drop",
    use: "設施升三階的唯一鑰匙",
    useEn: "The only key to upgrade facilities to Lv3",
    group: "boss",
  },
];

// ── 生活工具（/features）────────────────────────────────────────────
export type Tool = {
  name: string;
  nameEn: string;
  body: string;
  bodyEn: string;
};
export type ToolGroup = { group: string; groupEn: string; tools: Tool[] };
export const toolGroups: ToolGroup[] = [
  {
    group: "採集 / 觀測",
    groupEn: "Gathering / Observation",
    tools: [
      {
        name: "露光瓶",
        nameEn: "Dew Lantern",
        body: "右鍵給一段夜視，下礦比插火把舒服，用後留空瓶。",
        bodyEn:
          "Right-click for Night Vision. Better than torches underground; leaves an empty bottle.",
      },
      {
        name: "風標",
        nameEn: "Wind Vane",
        body: "右鍵讀當下時間／天氣／月相，提示現在可採的現象。",
        bodyEn:
          "Right-click to read current time / weather / moon phase and hint available phenomena.",
      },
      {
        name: "地脈探針",
        nameEn: "Leyline Probe",
        body: "短距掃描附近原版礦脈，action bar 持續顯示讀數。",
        bodyEn:
          "Short-range scan for nearby vanilla ores; reading shown on action bar continuously.",
      },
      {
        name: "花籤",
        nameEn: "Flower Bookmark",
        body: "潛行右鍵記地點，右鍵指引方向與距離。",
        bodyEn:
          "Sneak + right-click to mark a location; right-click to get direction and distance.",
      },
      {
        name: "星圖羅盤",
        nameEn: "Star Chart Compass",
        body: "右鍵讀出最近能量塔的方向與距離。",
        bodyEn:
          "Right-click to read direction and distance to the nearest energy tower.",
      },
      {
        name: "調律手冊",
        nameEn: "Tuning Manual",
        body: "右鍵翻開「下一個小步驟」。第一次採到現象時自動送一本。",
        bodyEn:
          "Right-click to flip to your next small step. Auto-given when you collect your first phenomenon.",
      },
    ],
  },
  {
    group: "建造",
    groupEn: "Building",
    tools: [
      {
        name: "石工槌",
        nameEn: "Stonework Hammer",
        body: "右鍵石材原地循環變體；先預覽再確認，有短冷卻。二階可一次塑形 3×3。",
        bodyEn:
          "Right-click stone to cycle variants in-place — preview then confirm. Tier 2: 3×3 shaping.",
      },
      {
        name: "築造杖",
        nameEn: "Construction Wand",
        body: "往一直線延伸放置，從背包消耗相同方塊。二階有直線／牆／地板／柱列四模式。",
        bodyEn:
          "Extend placement in a straight line, consuming matching blocks. Tier 2: four layout modes.",
      },
      {
        name: "藍圖",
        nameEn: "Blueprint",
        body: "右鍵半透明預覽多方塊結構，潛行右鍵扣材料一鍵蓋好。",
        bodyEn:
          "Right-click for a translucent structure preview; sneak + right-click to build using inventory materials.",
      },
    ],
  },
  {
    group: "植物 / 恢復",
    groupEn: "Plants / Recovery",
    tools: [
      {
        name: "花脈剪",
        nameEn: "Flower Vein Shears",
        body: "右鍵未熟作物催熟、成熟作物採收並補種。",
        bodyEn:
          "Right-click unripe crops to ripen; right-click ripe crops to harvest and replant.",
      },
      {
        name: "苔肥",
        nameEn: "Moss Fertilizer",
        body: "右鍵植物，對一小塊區域施骨粉。",
        bodyEn:
          "Right-click a plant to apply bone meal to a small surrounding area.",
      },
      {
        name: "苔露膏",
        nameEn: "Moss Balm",
        body: "消耗品，右鍵得一段溫和持續再生。",
        bodyEn:
          "Consumable — right-click for a gentle, continuous regeneration.",
      },
      {
        name: "雨紋繃帶",
        nameEn: "Rain Bandage",
        body: "消耗品，右鍵恢復少量生命，不取代食物與藥水。",
        bodyEn:
          "Consumable — right-click to recover some health. Does not replace food or potions.",
      },
    ],
  },
  {
    group: "輝能 / 後期",
    groupEn: "Radiance / Late Game",
    tools: [
      {
        name: "蓄能晶",
        nameEn: "Energy Crystal",
        body: "可攜帶的輝能電池；池滿後溢流自動注入背包裡的晶體。",
        bodyEn:
          "Portable radiance battery; overflows into other crystals in inventory when full.",
      },
      {
        name: "輝能之鏡",
        nameEn: "Radiance Mirror",
        body: "右鍵消耗日輝（抗火＋力量）、潛行右鍵消耗月輝（夜視＋緩降）。",
        bodyEn:
          "Right-click: Solar Radiance for Fire Resistance + Strength. Sneak + right-click: Lunar for Night Vision + Slow Falling.",
      },
      {
        name: "日炎鎬",
        nameEn: "Solar Pickaxe",
        body: "右鍵消耗日輝得一段急迫（挖掘加速）。工房 Lv2。",
        bodyEn:
          "Right-click to consume Solar Radiance for Haste. Workshop Lv2.",
      },
      {
        name: "月華灑",
        nameEn: "Lunar Sprinkler",
        body: "右鍵植物，消耗月輝對一片區域施骨粉。溫室 Lv2。",
        bodyEn:
          "Right-click a plant to consume Lunar Radiance and apply bone meal to an area. Greenhouse Lv2.",
      },
    ],
  },
  {
    group: "收納 / 移動",
    groupEn: "Storage / Mobility",
    tools: [
      {
        name: "月紗袋",
        nameEn: "Moon Pouch",
        body: "自動收納撿到的自然現象，右鍵一次取出全部。",
        bodyEn:
          "Auto-collects natural phenomena on pickup; right-click to retrieve all at once.",
      },
      {
        name: "雨痕門符",
        nameEn: "Rain Mark Talisman",
        body: "主世界右鍵前往遠征、遠征右鍵返回；正常路線改由書房遠征頁進出。",
        bodyEn:
          "Overworld: right-click to enter an expedition. Expedition: right-click to return. Normal entry via Study.",
      },
    ],
  },
];

// ── 設施（/features）────────────────────────────────────────────────
export type Facility = {
  name: string;
  nameEn: string;
  block: string;
  blockEn: string;
  levels: string[];
  levelsEn: string[];
};
export const facilities: Facility[] = [
  {
    name: "工房",
    nameEn: "Workshop",
    block: "工作台",
    blockEn: "Crafting Table",
    levels: [
      "Lv1：工具製作、建材整組轉換、雨息附魔（加經驗修補）。",
      "Lv2：二階石工槌、日炎鎬、加工產量加倍、附魔順帶耐久 III。",
      "Lv3：附魔再追加一個戰鬥附魔（鋒利／力量／保護／效率）。",
    ],
    levelsEn: [
      "Lv1: Tool crafting, stone conversion, Rain Breath enchanting (adds Mending).",
      "Lv2: Tier-2 Stonework Hammer, Solar Pickaxe, doubled processing output, Unbreaking III.",
      "Lv3: Enchanting adds one combat enchant (Sharpness / Power / Protection / Efficiency).",
    ],
  },
  {
    name: "書房",
    nameEn: "Study",
    block: "書架",
    blockEn: "Bookshelf",
    levels: [
      "Lv1：調律手冊、自然圖鑑、風標、月紗袋、星圖羅盤、遠征入口。",
      "Lv2：標記最近能量塔到鎖定地圖；可製作現象凝縮台藍圖。",
      "Lv3：全境預報；個人日／月輝上限各 ×1.5（200→300）。",
    ],
    levelsEn: [
      "Lv1: Tuning Manual, Nature Index, Wind Vane, Moon Pouch, Star Chart Compass, Expedition portal.",
      "Lv2: Mark nearest energy tower on a locked map; craft the Phenomenon Condenser blueprint.",
      "Lv3: Global forecast; personal Solar/Lunar Radiance cap ×1.5 (200→300).",
    ],
  },
  {
    name: "溫室",
    nameEn: "Greenhouse",
    block: "花盆",
    blockEn: "Flower Pot",
    levels: [
      "Lv1：花脈與苔華培育、花脈剪、苔露膏、苔肥。",
      "Lv2：月華灑、更多進階培育產物；可製作育苗機藍圖。",
      "Lv3：培育產出翻倍。",
    ],
    levelsEn: [
      "Lv1: Flower Vein and Moss Bloom cultivation, Flower Vein Shears, Moss Balm, Moss Fertilizer.",
      "Lv2: Lunar Sprinkler, more advanced cultivation products; craft Seedling Machine blueprint.",
      "Lv3: Cultivation output doubled.",
    ],
  },
];

// ── 輝能系統流程（/features）────────────────────────────────────────
export const radianceFlow: string[] = [
  "玩家站在天空下蓄能",
  "日塔 / 月塔產能",
  "中繼器接力",
  "輝能核心儲存",
  "設施升級 / 自動化 / BOSS 召喚消耗",
];
export const radianceFlowEn: string[] = [
  "Player accumulates under open sky",
  "Solar / Lunar Tower generates",
  "Relay transmits",
  "Radiance Nexus stores",
  "Facility upgrades / automation / BOSS summon",
];

// ── 遠征世界（/features）────────────────────────────────────────────
export type Expedition = {
  id: string;
  name: string;
  nameEn: string;
  theme: string;
  themeEn: string;
  material: string;
  materialEn: string;
  note: string;
  noteEn: string;
};
export const expeditions: Expedition[] = [
  {
    id: "rainfall_forest",
    name: "雨後森林",
    nameEn: "Rainfall Forest",
    theme: "晝、潮濕、苔蘚",
    themeEn: "Daytime, humid, mossy",
    material: "苔華",
    materialEn: "Moss Bloom",
    note: "永雨；回流溫室的農業／恢復系。",
    noteEn: "Permanent rain; feeds Greenhouse agriculture and recovery lines.",
  },
  {
    id: "moonless_waste",
    name: "永夜荒原",
    nameEn: "Moonless Waste",
    theme: "夜、荒蕪",
    themeEn: "Night, barren",
    material: "月輝核心",
    materialEn: "Lunar Core",
    note: "永夜＝唯一能整天穩定蓄月輝；月線。",
    noteEn:
      "Permanent night — the only place to accumulate Lunar Radiance all day; moon line.",
  },
  {
    id: "tidal_depths",
    name: "潮汐深淵",
    nameEn: "Tidal Depths",
    theme: "暖海、正常日夜",
    themeEn: "Warm ocean, normal day/night",
    material: "日輝核心",
    materialEn: "Solar Core",
    note: "蓄能 ×2；日線；專屬潮汐神殿與小王。",
    noteEn: "Radiance ×2; solar line; exclusive Tidal Temple and sub-boss.",
  },
  {
    id: "eclipse_realm",
    name: "暮蝕之境",
    nameEn: "Eclipse Realm",
    theme: "永遠陰暗的蝕",
    themeEn: "Eternal eclipse darkness",
    material: "蝕輝結晶",
    materialEn: "Eclipse Crystal",
    note: "BOSS 戰場；需先走過日月兩線才解鎖。",
    noteEn:
      "BOSS arena; requires completing both solar and lunar lines to unlock.",
  },
];

// ── BOSS（/features）────────────────────────────────────────────────
export type Boss = {
  name: string;
  nameEn: string;
  role: string;
  roleEn: string;
  body: string;
  bodyEn: string;
};
export const bosses: Boss[] = [
  {
    name: "潮汐守望者",
    nameEn: "Tidal Watcher",
    role: "小王",
    roleEn: "Mini-Boss",
    body: "潮汐深淵海床上的潮汐神殿守護者，強化版遠古守衛。神殿寶箱給日輝核心。",
    bodyEn:
      "Guardian of the Tidal Temple on the Tidal Depths seabed — a reinforced Elder Guardian. Temple chest drops the Solar Core.",
  },
  {
    name: "蝕影守望者",
    nameEn: "Eclipse Watcher",
    role: "主 BOSS",
    roleEn: "Main BOSS",
    body: "暮蝕之境的收束點。手持日輝核心＋月輝核心右鍵日月儀召喚；半血進入月相更狂暴。擊敗掉落蝕輝結晶。",
    bodyEn:
      "The culmination of the Eclipse Realm. Hold both Solar and Lunar Cores and right-click the Sun-Moon Altar to summon; enters a berserk moon phase at half health. Drops Eclipse Crystal.",
  },
];

// ── 指令（/features）────────────────────────────────────────────────
export type Command = { cmd: string; desc: string; descEn: string };
export const playerCommands: Command[] = [
  {
    cmd: "/lyco help",
    desc: "列出能用的指令",
    descEn: "List available commands",
  },
  { cmd: "/lyco version", desc: "查看版本", descEn: "Check version" },
  { cmd: "/lyco workshop", desc: "開工房", descEn: "Open Workshop" },
  { cmd: "/lyco study", desc: "開書房", descEn: "Open Study" },
  { cmd: "/lyco greenhouse", desc: "開溫室", descEn: "Open Greenhouse" },
  { cmd: "/lyco progress", desc: "開調律之路", descEn: "Open Tuning Path" },
  {
    cmd: "/lyco nexus share",
    desc: "分享你的輝能核心",
    descEn: "Share your Radiance Nexus",
  },
  { cmd: "/lyco nexus unshare", desc: "取消分享核心", descEn: "Unshare nexus" },
];

// ── 教學步驟（/tutorial）────────────────────────────────────────────
export type TutorialStep = {
  id: string;
  title: string;
  titleEn: string;
  body: string;
  bodyEn: string;
};
export const tutorialSteps: TutorialStep[] = [
  {
    id: "vanilla",
    title: "照原版生存玩就好",
    titleEn: "Just play vanilla",
    body: "Lycohism 的東西會自己浮出來。你照常砍樹、挖礦、蓋家，世界會慢慢多出一層會回應你的自然現象。",
    bodyEn:
      "Lycohism's content surfaces on its own. Chop trees, mine, and build — the world gradually adds a layer of natural magic that responds to you.",
  },
  {
    id: "gesture",
    title: "記住潛行＋空手＋右鍵",
    titleEn: "Remember: Sneak + Empty Hand + Right-click",
    body: "設施不是用指令開的，是對方塊用「潛行＋空手＋右鍵」：工房對工作台、書房對書架、溫室對花盆。空手是刻意設計，避免跟原版互動衝突。",
    bodyEn:
      'Facilities open via "Sneak + Empty Hand + Right-click": Workshop → Crafting Table, Study → Bookshelf, Greenhouse → Flower Pot. Empty hand is intentional to avoid conflict with vanilla.',
  },
  {
    id: "first-material",
    title: "第一個素材：晨露",
    titleEn: "First material: Morning Dew",
    body: "清晨在草地上破壞草、花，有機會掉晨露。重點是對的時間、對的地點——晨露只在清晨、只在植被上。",
    bodyEn:
      "At dawn, break grass and flowers — there is a chance of dropping Morning Dew. Right time, right place: Morning Dew only appears at dawn on plant-covered blocks.",
  },
  {
    id: "workshop",
    title: "修復工房",
    titleEn: "Repair the Workshop",
    body: "採到幾滴晨露後，潛行空手右鍵工作台打開工房。一開始它是壞的，選單會列出修復材料（晨露＋一些木板石材）。修好就是 Lv1。",
    bodyEn:
      "Once you have Morning Dew, sneak + empty-hand right-click a Crafting Table. It starts broken — the menu lists repair materials. Once repaired it becomes Lv1.",
  },
  {
    id: "tools",
    title: "做第一批工具",
    titleEn: "Craft your first tools",
    body: "第一個值得做的大概是露光瓶——下礦給你一段夜視。其他像石工槌、花籤也都在工房，按鈕會寫清楚成本與用途。",
    bodyEn:
      "First thing worth making is probably the Dew Lantern — gives Night Vision underground. Stonework Hammer and Flower Bookmark are also in the Workshop; buttons show cost and purpose.",
  },
  {
    id: "study-greenhouse",
    title: "修復書房與溫室",
    titleEn: "Repair the Study and Greenhouse",
    body: "同一套邏輯，不同方塊。書房（書架）放紀錄與遠征入口；溫室（花盆）用花脈培育農作素材。",
    bodyEn:
      "Same pattern, different block. Study (Bookshelf) holds records and the Expedition portal; Greenhouse (Flower Pot) cultivates agricultural materials from Flower Veins.",
  },
  {
    id: "progression",
    title: "不知道幹嘛時看調律之路",
    titleEn: "Check the Tuning Path when unsure",
    body: "書房裡能打開「調律之路」。第一個未完成的章節就是你現在的目標，會給提示；後面先藏起來。它也對映原版 advancement 畫面。",
    bodyEn:
      'Open "Tuning Path" from the Study. The first incomplete chapter is your current goal with a hint; the rest stays hidden. It mirrors the vanilla advancement screen.',
  },
  {
    id: "radiance",
    title: "輝能入門",
    titleEn: "Radiance basics",
    body: "站在天空下就會自己蓄能，白天蓄日輝、晚上蓄月輝。畫面上方 boss bar 是目前量。池滿後溢流進背包裡的蓄能晶。",
    bodyEn:
      "Standing under open sky accumulates radiance — Solar by day, Lunar by night. The boss bar shows current levels. When full, it overflows into Energy Crystals in inventory.",
  },
  {
    id: "tower-relay-core",
    title: "塔、中繼器、核心的關係",
    titleEn: "Tower, Relay, and Nexus",
    body: "塔產能 → 中繼器接力 → 核心儲存 → 拿去升級設施。塔頂要見天；核心蓋在塔水平 48 格內，靠近會看到流動光束。",
    bodyEn:
      "Tower generates → Relay transmits → Nexus stores → spend on upgrades. Tower tops need open sky; Nexus must be within 48 horizontal blocks of a tower.",
  },
  {
    id: "automation",
    title: "自動化機器",
    titleEn: "Automation machines",
    body: "做一台自動調律機（工房 Lv2 藍圖），右鍵高爐認領，正上方放箱子丟原料。只要在核心 48 格內、核心有對應輝能，它就會自己加工。",
    bodyEn:
      "Craft an Auto-Tuner (Workshop Lv2 blueprint), right-click a Blast Furnace to claim, place chest above for input. Needs a nearby nexus with sufficient radiance.",
  },
  {
    id: "upgrade",
    title: "升級設施與藍圖",
    titleEn: "Upgrading facilities and blueprints",
    body: "升 Lv2 要先把設施蓋進對應的升級結構。點「升級」若還沒蓋好，會直接塞一張藍圖給你，照輪廓蓋好再點一次。",
    bodyEn:
      'Upgrading to Lv2 requires building the facility into its upgrade structure. Click "Upgrade" — if not built, you get a blueprint. Build the outline and click again.',
  },
  {
    id: "sanctum",
    title: "封印祠",
    titleEn: "Seal Shrines",
    body: "主世界偶爾出現的小祠。寶箱打不開，先碰過輝能核心那條線，再手持蓄能晶右鍵中央鑿刻深板岩。解封進度每位玩家分開記。",
    bodyEn:
      "Rare shrines in the overworld. Chest is locked — first reach the Radiance Nexus questline, then right-click the central chiseled deepslate while holding an Energy Crystal.",
  },
  {
    id: "expedition",
    title: "遠征",
    titleEn: "Expeditions",
    body: "書房遠征頁前往主世界以外的世界。雨後森林產苔華、永夜荒原產月輝核心、潮汐深淵產日輝核心，暮蝕之境是 BOSS 戰場。遠征不洗主世界進度。",
    bodyEn:
      "Travel via the Study Expedition page. Rainfall Forest drops Moss Bloom; Moonless Waste drops Lunar Cores; Tidal Depths drops Solar Cores; Eclipse Realm is the BOSS arena.",
  },
  {
    id: "altar",
    title: "輝能祭壇",
    titleEn: "Radiance Altar",
    body: "高階合成搬到祭壇：把素材丟在祭壇周圍 → 手持催化物右鍵中央附魔台 → 消耗身上輝能煉成。空手右鍵祭壇會列出步驟與配方。",
    bodyEn:
      "Advanced crafting: drop materials around the altar → hold catalyst and right-click the center Enchanting Table → consumes your radiance. Right-click empty-handed to see recipes.",
  },
  {
    id: "reminders",
    title: "小提醒與常用指令",
    titleEn: "Reminders and common commands",
    body: "/lyco help 列指令、/lyco progress 直接開調律之路。設施也能用 /lyco workshop|study|greenhouse 開。這是 BETA，核心功能都在，卡住歡迎回報。",
    bodyEn:
      "/lyco help lists commands; /lyco progress opens Tuning Path. Facilities also open via /lyco workshop|study|greenhouse. Now in BETA — core features are all in; if stuck, feel free to report.",
  },
];

// ── 卡住點提示（/tutorial 醒目卡）───────────────────────────────────
export type Gotcha = {
  problem: string;
  problemEn: string;
  fix: string;
  fixEn: string;
};
export const tutorialGotchas: Gotcha[] = [
  {
    problem: "設施打不開",
    problemEn: "Facility won't open",
    fix: "潛行 + 空手 + 右鍵對應方塊（工房對工作台、書房對書架、溫室對花盆）。",
    fixEn:
      "Sneak + Empty Hand + Right-click the correct block (Workshop → Crafting Table, Study → Bookshelf, Greenhouse → Flower Pot).",
  },
  {
    problem: "塔沒有產能",
    problemEn: "Tower not generating",
    fix: "目前只有自然生成、管理員或藍圖放置的塔會產能；玩家手堆暫不產。",
    fixEn:
      "Only worldgen, admin, or blueprint-placed towers currently generate radiance. Player-built towers do not generate yet.",
  },
  {
    problem: "核心沒收到能量",
    problemEn: "Nexus not receiving energy",
    fix: "確認塔與核心距離（水平 48 格內）、塔頂是否見天、中繼器是否接上。",
    fixEn:
      "Check: tower-nexus distance (≤48 horizontal blocks), tower top has open sky, relays are connected.",
  },
  {
    problem: "自動化機器不跑",
    problemEn: "Automation not running",
    fix: "右鍵控制器認領，正上方放箱子當原料倉，附近要有輝能核心與足夠輝能。",
    fixEn:
      "Right-click controller to claim, place chest directly above as input, ensure nearby nexus with sufficient radiance.",
  },
  {
    problem: "祭壇不會合成",
    problemEn: "Altar not crafting",
    fix: "素材是丟在祭壇周圍，手上拿催化物右鍵中央附魔台，不是放進選單。",
    fixEn:
      "Drop materials around the altar, hold the catalyst and right-click the central Enchanting Table — items go on the floor, not in a menu.",
  },
];

// ── 下載頁 ──────────────────────────────────────────────────────────
export const licenseSummary =
  "採用 TinyYana Universal Software License v1.0。可免費使用與修改，但不可宣稱為自己的作品，也不可在未取得 TinyYana 書面同意前，把它作為營利產品或服務的核心。";
export const licenseSummaryEn =
  "Uses TinyYana Universal Software License v1.0. Free to use and modify, but you may not claim it as your own work or use it as the core of a commercial product or service without written consent from TinyYana.";

export const audience: string[] = [
  "想要原版生存多一層目標的玩家",
  "想要 Paper 伺服器內容擴充的服主",
  "喜歡自然魔法感的玩家",
];
export const audienceEn: string[] = [
  "Players who want extra goals layered on vanilla survival",
  "Server admins who want a Paper server content expansion",
  "Players who enjoy a natural-magic aesthetic",
];

export const notGuaranteed: string[] = [
  "長期多人伺服器穩定性",
  "完整平衡",
  "所有內容都已最終定案",
];
export const notGuaranteedEn: string[] = [
  "Long-term multiplayer server stability",
  "Complete balance",
  "All content is finalized",
];
