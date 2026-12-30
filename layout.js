(function () {
  const path = location.pathname.split("/").pop() || "index.html";
  const links = [
    { href: "index.html", label: "Home" },
    { href: "esplora.html", label: "Esplora Asana" },
    { href: "pratiche.html", label: "Pratiche Pronte" },
    { href: "attiva.html", label: "Pratica Attiva" },
    { href: "percorso.html", label: "Il Mio Percorso" }
  ];

  const headerHTML = `
    <header class="site-header">
      <div class="header-left">
        <button class="menu-btn" id="openDrawer" aria-label="Apri menu">☰</button>
        <a href="index.html" class="brand">Yoga <span>Atlas</span></a>
      </div>
      <a href="attiva.html" class="btn btn-outline btn-sm">Pratica</a>
    </header>

    <div class="drawer-backdrop" id="drawerBackdrop"></div>
    <aside class="drawer" id="siteDrawer" aria-label="Navigazione principale">
      <div class="drawer-head">
        <a href="index.html" class="brand">Yoga <span>Atlas</span></a>
        <button class="menu-btn" id="closeDrawer" aria-label="Chiudi menu">✕</button>
      </div>
      <nav class="drawer-nav">
        ${links
          .map(
            (l) =>
              `<a href="${l.href}" class="${path === l.href ? "active" : ""}">${l.label}</a>`
          )
          .join("")}
      </nav>
      <div class="drawer-footer">
        <button class="btn btn-outline btn-sm" id="exportJsonBtn">Esporta JSON</button>
        <label class="btn btn-outline btn-sm" style="cursor:pointer;">
          Importa JSON
          <input type="file" id="importJsonInput" accept="application/json" hidden />
        </label>
      </div>
    </aside>
  `;

  document.body.insertAdjacentHTML("afterbegin", headerHTML);

  const drawer = document.getElementById("siteDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const open = () => { drawer.classList.add("open"); backdrop.classList.add("open"); };
  const close = () => { drawer.classList.remove("open"); backdrop.classList.remove("open"); };

  document.getElementById("openDrawer").addEventListener("click", open);
  document.getElementById("closeDrawer").addEventListener("click", close);
  backdrop.addEventListener("click", close);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

  // Export / Import rapido
  document.getElementById("exportJsonBtn").addEventListener("click", () => {
    const payload = {
      history: JSON.parse(localStorage.getItem("yoga_atlas_v3_history") || "[]"),
      custom: JSON.parse(localStorage.getItem("yoga_atlas_v3_custom_practices") || "[]")
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "yoga-atlas-backup.json";
    a.click();
  });

  document.getElementById("importJsonInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (Array.isArray(data.history)) localStorage.setItem("yoga_atlas_v3_history", JSON.stringify(data.history));
        if (Array.isArray(data.custom)) localStorage.setItem("yoga_atlas_v3_custom_practices", JSON.stringify(data.custom));
        alert("Backup importato con successo.");
        location.reload();
      } catch {
        alert("File JSON non valido.");
      }
    };
    reader.readAsText(file);
  });
})();