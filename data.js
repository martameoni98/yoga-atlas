const ASANAS = [
  {
    id: "tadasana",
    name: "Tadasana",
    it: "Posizione della Montagna",
    category: "In piedi",
    district: "Postura globale",
    focus: "Allineamento, radicamento e tono posturale",
    strengthens: ["Quadricipiti", "Glutei", "Core profondo", "Erettori spinali"],
    stretches: ["Fascia plantare (lieve)", "Catena anteriore (con apertura toracica)"],
    organs: "Favorisce una ventilazione polmonare più uniforme e riduce la compressione addominale da seduti",
    mtc: { meridians: ["Reni (KI)", "Vescica (BL)"], note: "Asse verticale e radicamento" },
    svg: ""
  },
  {
    id: "urdhva-hastasana",
    name: "Urdhva Hastasana",
    it: "Saluto verso l'Alto",
    category: "In piedi",
    district: "Spalle e dorso",
    focus: "Estensione toracica e mobilità scapolare",
    strengthens: ["Deltoidi", "Dentato anteriore", "Core"],
    stretches: ["Gran dorsale", "Intercostali", "Pettorali"],
    organs: "Espande la gabbia toracica e stimola il diaframma",
    mtc: { meridians: ["Polmone (LU)", "Cuore (HT)"], note: "Apertura della loggia toracica" },
    svg: ""
  },
  {
    id: "uttanasana",
    name: "Uttanasana",
    it: "Piegamento in Avanti in Piedi",
    category: "In piedi",
    district: "Catena posteriore",
    focus: "Allungamento posteriore e scarico nervoso",
    strengthens: ["Flessori dell'anca (controllo)", "Quadricipiti (stabilità rotulea)"],
    stretches: ["Ischiocrurali", "Polpacci", "Erettori spinali"],
    organs: "Compressione dolce sull'addome con possibile stimolo peristaltico",
    mtc: { meridians: ["Vescica (BL)", "Reni (KI)"], note: "Linea posteriore completa" },
    svg: ""
  },
  {
    id: "ardha-uttanasana",
    name: "Ardha Uttanasana",
    it: "Mezzo Piegamento in Avanti",
    category: "In piedi",
    district: "Schiena",
    focus: "Estensione assiale e controllo del tronco",
    strengthens: ["Erettori spinali", "Multifidi", "Glutei", "Romboidi"],
    stretches: ["Ischiocrurali (modulato)"],
    organs: "Attiva il diaframma in appoggio e alleggerisce la zona lombare",
    mtc: { meridians: ["Vescica (BL)", "Governatore (GV)"], note: "Allungamento del rachide" },
    svg: ""
  },
  {
    id: "utkatasana",
    name: "Utkatasana",
    it: "Posizione della Sedia",
    category: "In piedi",
    district: "Gambe",
    focus: "Forza resistente degli arti inferiori e core",
    strengthens: ["Quadricipiti", "Glutei", "Adduttori", "Retto e trasverso dell'addome"],
    stretches: ["Soleo e caviglie (se il tallone resta a terra)", "Flessori toracici"],
    organs: "Aumenta la domanda cardiorespiratoria e il calore metabolico",
    mtc: { meridians: ["Stomaco (ST)", "Milza (SP)"], note: "Terra e centro digestivo" },
    svg: ""
  },
  {
    id: "adho-mukha-svanasana",
    name: "Adho Mukha Svanasana",
    it: "Cane a Testa in Giù",
    category: "In piedi / Inversione dolce",
    district: "Catena posteriore",
    focus: "Decompressione spinale e stabilità scapolare",
    strengthens: ["Deltoidi", "Tricipiti", "Dentato anteriore", "Quadricipiti"],
    stretches: ["Ischiocrurali", "Gastrocnemio e soleo", "Gran dorsale"],
    organs: "Ritorno venoso facilitato e lieve inversione del baricentro",
    mtc: { meridians: ["Vescica (BL)", "Reni (KI)"], note: "Scarico della catena posteriore" },
    svg: ""
  },
  {
    id: "phalakasana",
    name: "Phalakasana",
    it: "Panca",
    category: "Core e appoggi",
    district: "Core e spalle",
    focus: "Stabilità antigravitaria e controllo pelvico",
    strengthens: ["Trasverso dell'addome", "Retto addominale", "Obliqui", "Dentato anteriore", "Tricipiti"],
    stretches: ["Fascia plantare", "Flessori del polso (con allineamento)"],
    organs: "Sostiene la parete addominale e la coordinazione respiratoria",
    mtc: { meridians: ["Stomaco (ST)", "Intestino Crasso (LI)"], note: "Centro e contenimento" },
    svg: ""
  },
  {
    id: "chaturanga-dandasana",
    name: "Chaturanga Dandasana",
    it: "Bastone a Quattro Appoggi",
    category: "Core e appoggi",
    district: "Arti superiori e core",
    focus: "Forza eccentrica e concentrica di spinta",
    strengthens: ["Pettorali", "Tricipiti", "Deltoidi anteriori", "Core"],
    stretches: ["Flessori dell'anca (in tenuta)"],
    organs: "Elevato impegno muscolare e respiratorio",
    mtc: { meridians: ["Polmone (LU)", "Pericardio (PC)"], note: "Tono e centratura" },
    svg: ""
  },
  {
    id: "urdhva-mukha-svanasana",
    name: "Urdhva Mukha Svanasana",
    it: "Cane a Testa in Su",
    category: "Estensioni",
    district: "Schiena e torace",
    focus: "Estensione della colonna ed apertura anteriore",
    strengthens: ["Erettori spinali", "Glutei", "Tricipiti", "Trapezio medio/basso"],
    stretches: ["Retto addominale", "Pettorali", "Ileo-psoas"],
    organs: "Espansione anteriore del torace e trazione dolce sull'addome",
    mtc: { meridians: ["Stomaco (ST)", "Concezione (CV)"], note: "Apertura frontale" },
    svg: ""
  },
  {
    id: "bhujangasana",
    name: "Bhujangasana",
    it: "Posizione del Cobra",
    category: "Estensioni",
    district: "Schiena",
    focus: "Mobilità in estensione dorsale e lombare bassa",
    strengthens: ["Erettori spinali", "Multifidi", "Glutei"],
    stretches: ["Retto addominale", "Pettorali", "Flessori anteriori delle spalle"],
    organs: "Stimolo meccanico anteriore e apertura respiratoria apicale",
    mtc: { meridians: ["Concezione (CV)", "Reni (KI)"], note: "Vitalità e tono dorsale" },
    svg: ""
  },
  {
    id: "virabhadrasana-1",
    name: "Virabhadrasana I",
    it: "Guerriero I",
    category: "In piedi",
    district: "Gambe e anche",
    focus: "Forza degli arti inferiori ed estensione dell'anca posteriore",
    strengthens: ["Quadricipiti", "Glutei", "Adduttori", "Deltoidi"],
    stretches: ["Ileo-psoas (gamba dietro)", "Gastrocnemio/soleo (gamba dietro)", "Intercostali"],
    organs: "Apertura toracica e attivazione circolatoria periferica",
    mtc: { meridians: ["Stomaco (ST)", "Fegato (LR)"], note: "Direzione e spinta" },
    svg: ""
  },
  {
    id: "virabhadrasana-2",
    name: "Virabhadrasana II",
    it: "Guerriero II",
    category: "In piedi",
    district: "Gambe",
    focus: "Resistenza, apertura pelvica e stabilità",
    strengthens: ["Quadricipiti", "Gluteo medio", "Deltoidi", "Core"],
    stretches: ["Adduttori (gamba anteriore)", "Pettorali (apertura)"],
    organs: "Sostiene il ritmo respiratorio in tenuta statica",
    mtc: { meridians: ["Milza (SP)", "Fegato (LR)"], note: "Stabilità laterale e focus" },
    svg: ""
  },
  {
    id: "virabhadrasana-3",
    name: "Virabhadrasana III",
    it: "Guerriero III",
    category: "Equilibrio",
    district: "Catena posteriore",
    focus: "Equilibrio monopodalico e controllo del bacino",
    strengthens: ["Gluteo medio e grande", "Ischiocrurali (stabilità)", "Erettori spinali", "Core"],
    stretches: ["Ischiocrurali (gamba sollevata, con controllo)"],
    organs: "Richiede propriocezione fine e respiro calmo",
    mtc: { meridians: ["Vescica (BL)", "Reni (KI)"], note: "Asse orizzontale e concentrazione" },
    svg: ""
  },
  {
    id: "utthita-trikonasana",
    name: "Utthita Trikonasana",
    it: "Posizione del Triangolo Esteso",
    category: "In piedi",
    district: "Gambe e fianchi",
    focus: "Allungamento laterale e stabilità dell'anca",
    strengthens: ["Quadricipiti", "Gluteo medio", "Obliqui", "Core"],
    stretches: ["Ischiocrurali", "Adduttori", "Quadrato dei lombi", "Intercostali"],
    organs: "Mobilità laterale del tronco con lieve torsione",
    mtc: { meridians: ["Cistifellea (GB)", "Fegato (LR)"], note: "Linea laterale del corpo" },
    svg: ""
  },
  {
    id: "utthita-parsvakonasana",
    name: "Utthita Parsvakonasana",
    it: "Angolo Laterale Esteso",
    category: "In piedi",
    district: "Gambe e tronco",
    focus: "Forza in affondo e lunga linea laterale",
    strengthens: ["Quadricipiti", "Glutei", "Obliqui", "Dentato anteriore"],
    stretches: ["Adduttori", "Gran dorsale", "Intercostali", "Ileo-psoas (lato posteriore)"],
    organs: "Profonda espansione costale su un emitorace",
    mtc: { meridians: ["Cistifellea (GB)", "Polmone (LU)"], note: "Apertura laterale e respiro" },
    svg: ""
  },
  {
    id: "parivrtta-trikonasana",
    name: "Parivrtta Trikonasana",
    it: "Triangolo Ruotato",
    category: "Torsioni",
    district: "Tronco e gambe",
    focus: "Torsione toracica e stabilità pelvica",
    strengthens: ["Quadricipiti", "Glutei", "Obliqui", "Multifidi"],
    stretches: ["Ischiocrurali", "Gluteo (lato in torsione)", "Pettorali"],
    organs: "Azione rotatoria dolce sui visceri addominali",
    mtc: { meridians: ["Cistifellea (GB)", "Fegato (LR)"], note: "Drenaggio e rotazione" },
    svg: ""
  },
  {
    id: "prasarita-padottanasana",
    name: "Prasarita Padottanasana",
    it: "Piegamento in Avanti a Gambe Divaricate",
    category: "In piedi",
    district: "Interno coscia e schiena",
    focus: "Adduzione controllata e decompressione",
    strengthens: ["Quadricipiti (tenuta)", "Flessori dell'anca"],
    stretches: ["Adduttori (gracile, adduttore lungo/magno)", "Ischiocrurali", "Erettori spinali"],
    organs: "Rilassamento del diaframma e lieve inversione",
    mtc: { meridians: ["Fegato (LR)", "Milza (SP)", "Reni (KI)"], note: "Meridiani interni delle gambe" },
    svg: ""
  },
  {
    id: "parsvottanasana",
    name: "Parsvottanasana",
    it: "Allungamento Laterale Intenso",
    category: "In piedi",
    district: "Catena posteriore",
    focus: "Mobilità ischiocrurale e allineamento del bacino",
    strengthens: ["Quadricipiti", "Core", "Erettori spinali"],
    stretches: ["Ischiocrurali (gamba anteriore)", "Polpacci", "Gran dorsale (con mani dietro)"],
    organs: "Compressione moderata della regione addominale",
    mtc: { meridians: ["Vescica (BL)", "Fegato (LR)"], note: "Allungamento asimmetrico" },
    svg: ""
  },
  {
    id: "anjaneyasana",
    name: "Anjaneyasana",
    it: "Affondo Basso a Mezzaluna",
    category: "In piedi / Anche",
    district: "Anche",
    focus: "Apertura del flessore anteriore dell'anca",
    strengthens: ["Quadricipiti (gamba avanti)", "Glutei", "Core"],
    stretches: ["Ileo-psoas", "Retto femorale", "Pettorali (se con braccia su)"],
    organs: "Scarico della tensione pelvica anteriore",
    mtc: { meridians: ["Stomaco (ST)", "Reni (KI)"], note: "Linea anteriore dell'anca" },
    svg: ""
  },
  {
    id: "vrksasana",
    name: "Vrksasana",
    it: "Posizione dell'Albero",
    category: "Equilibrio",
    district: "Equilibrio e anche",
    focus: "Stabilità della caviglia, bacino e attenzione",
    strengthens: ["Tibiali e muscoli intrinseci del piede", "Gluteo medio", "Core"],
    stretches: ["Adduttori / intrarotatori (in apertura d'anca)"],
    organs: "Regolazione del ritmo respiratorio tramite focus visivo",
    mtc: { meridians: ["Reni (KI)", "Fegato (LR)"], note: "Radicamento e calma mentale" },
    svg: ""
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
