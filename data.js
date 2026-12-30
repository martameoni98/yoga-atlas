const ASANAS = [
  {
    id: "balasana",
    name: "Balasana",
    it: "Posizione del Bambino",
    district: "Schiena",
    focus: "Decompressione lombare",
    mtc: "Meridiano di Vescica (BL) · Calo simpatico",
    muscles: "Erettori spinali, glutei, spalle",
    svg: `<svg viewBox="0 0 180 120" width="100%" height="140" aria-label="Balasana">
      <line x1="15" y1="98" x2="165" y2="98" stroke="#cfc8bc" stroke-width="2"/>
      <path d="M40,95 Q60,60 95,66 Q120,70 142,95" fill="none" stroke="#3e6b5c" stroke-width="4" stroke-linecap="round"/>
      <circle cx="132" cy="80" r="10" fill="none" stroke="#3e6b5c" stroke-width="3"/>
      <path d="M95,66 Q118,86 155,95" fill="none" stroke="#c05a43" stroke-width="2.5" stroke-dasharray="4 4" class="mtc-layer"/>
    </svg>`
  },
  {
    id: "adho-mukha",
    name: "Adho Mukha Svanasana",
    it: "Cane a Testa in Giù",
    district: "Catena posteriore",
    focus: "Allungamento e stabilità",
    mtc: "Meridiano di Vescica (BL) e Reni (KI)",
    muscles: "Ischiocrurali, polpacci, spalle, dorso",
    svg: `<svg viewBox="0 0 180 120" width="100%" height="140" aria-label="Adho Mukha Svanasana">
      <line x1="15" y1="102" x2="165" y2="102" stroke="#cfc8bc" stroke-width="2"/>
      <path d="M35,100 L88,30 L145,100" fill="none" stroke="#3e6b5c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="110" cy="58" r="8" fill="none" stroke="#3e6b5c" stroke-width="3"/>
      <path d="M35,100 L88,30 L145,100" fill="none" stroke="#c05a43" stroke-width="2" stroke-dasharray="4 4" class="mtc-layer"/>
    </svg>`
  },
  {
    id: "virabhadrasana-2",
    name: "Virabhadrasana II",
    it: "Guerriero II",
    district: "Gambe",
    focus: "Radicamento e forza",
    mtc: "Meridiano di Milza (SP) e Fegato (LR)",
    muscles: "Quadricipiti, adduttori, deltoidi",
    svg: `<svg viewBox="0 0 180 120" width="100%" height="140" aria-label="Virabhadrasana II">
      <line x1="15" y1="104" x2="165" y2="104" stroke="#cfc8bc" stroke-width="2"/>
      <path d="M52,102 L72,72 L90,72 L120,102 M90,72 L90,38 M52,46 L128,46" fill="none" stroke="#3e6b5c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="90" cy="26" r="8" fill="none" stroke="#3e6b5c" stroke-width="3"/>
      <path d="M72,72 L90,38" fill="none" stroke="#c05a43" stroke-width="2.5" stroke-dasharray="4 4" class="mtc-layer"/>
    </svg>`
  },
  {
    id: "setu-bandha",
    name: "Setu Bandhasana",
    it: "Posizione del Ponte",
    district: "Schiena",
    focus: "Apertura toracica",
    mtc: "Meridiano di Stomaco (ST) e Cuore (HT)",
    muscles: "Glutei, erettori spinali, pettorali",
    svg: `<svg viewBox="0 0 180 120" width="100%" height="140" aria-label="Setu Bandhasana">
      <line x1="15" y1="100" x2="165" y2="100" stroke="#cfc8bc" stroke-width="2"/>
      <path d="M35,96 L65,64 Q95,58 125,68 L145,98" fill="none" stroke="#3e6b5c" stroke-width="4" stroke-linecap="round"/>
      <circle cx="54" cy="86" r="8" fill="none" stroke="#3e6b5c" stroke-width="3"/>
      <path d="M65,64 Q95,58 125,68" fill="none" stroke="#c05a43" stroke-width="2.5" stroke-dasharray="4 4" class="mtc-layer"/>
    </svg>`
  }
];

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