const CATEGORY_MAP = {
  "in-piedi": "In piedi",
  "equilibrio": "Equilibrio (gambe e braccia)",
  "piegamenti-avanti": "Piegamenti in avanti",
  "estensioni": "Estensioni all'indietro / apertura del torace",
  "torsioni": "Torsioni",
  "apertura-anche": "Apertura delle anche",
  "sedute-transizione": "Sedute e di base / transizione",
  "inversioni": "Inversioni",
  "rilassamento-meditazione": "Rilassamento e meditazione"
};

const DEFAULT_PRACTICES = [
  {
    id: "mattina-radice",
    title: "Risveglio & Radicamento",
    tag: "Energetico",
    moment: "Mattina",
    duration: 15,
    asana: 8,
    pranayama: 4,
    meditazione: 3,
    benefits: "Mobilità spinale, attivazione gambe, respiro chiaro",
    steps: [
      { label: "Respiro diaframmatico", duration: 180, type: "pranayama" },
      { label: "Adho Mukha Svanasana", duration: 240, type: "asana" },
      { label: "Virabhadrasana II", duration: 240, type: "asana" },
      { label: "Ascolto seduto", duration: 180, type: "meditazione" }
    ]
  },
  {
    id: "sera-decompressione",
    title: "Decompressione Serale",
    tag: "Restorative / Yin",
    moment: "Sera",
    duration: 12,
    asana: 6,
    pranayama: 3,
    meditazione: 3,
    benefits: "Scarico lombare, calo simpatico, qualità del sonno",
    steps: [
      { label: "Balasana", duration: 240, type: "asana" },
      { label: "Setu Bandhasana morbido", duration: 180, type: "asana" },
      { label: "Espirazione prolungata 4-6", duration: 180, type: "pranayama" },
      { label: "Body scan finale", duration: 180, type: "meditazione" }
    ]
  }
];

const AtlasStore = {
  _asanasCache: null,

  async loadAsanas() {
    if (this._asanasCache) return this._asanasCache;

    const idxRes = await fetch("data/index.json");
    if (!idxRes.ok) throw new Error("Impossibile leggere data/index.json");
    const entries = await idxRes.json();

    const lists = await Promise.all(
      entries.map(async (entry) => {
        const path = typeof entry === "string" ? entry : entry.file;
        const catId = typeof entry === "string" ? null : entry.id;
        const catLabel = catId ? CATEGORY_MAP[catId] : null;

        const res = await fetch(path);
        if (!res.ok) throw new Error(`Impossibile caricare ${path}`);
        const items = await res.json();

        return items.map((item) => ({
          ...item,
          categoryId: item.categoryId || catId || null,
          category: item.category || catLabel || "Altro"
        }));
      })
    );

    const byId = new Map();
    for (const item of lists.flat()) {
      if (item && item.id) byId.set(item.id, item);
    }

    this._asanasCache = Array.from(byId.values());
    return this._asanasCache;
  },

  getHistory() {
    return JSON.parse(localStorage.getItem("yoga_atlas_v3_history") || "[]");
  },
  addHistory(entry) {
    const list = this.getHistory();
    list.unshift({ ...entry, date: new Date().toISOString() });
    localStorage.setItem("yoga_atlas_v3_history", JSON.stringify(list));
  },
  getCustomPractices() {
    return JSON.parse(localStorage.getItem("yoga_atlas_v3_custom_practices") || "[]");
  },
  saveCustomPractice(practice) {
    const list = this.getCustomPractices();
    list.push({ ...practice, custom: true, id: "custom-" + Date.now() });
    localStorage.setItem("yoga_atlas_v3_custom_practices", JSON.stringify(list));
  },
  getAllPractices() {
    return [...DEFAULT_PRACTICES, ...this.getCustomPractices()];
  }
};
