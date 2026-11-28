(function () {
  const D = window.SCIENCE_FAIR;
  const ORDER = ["small", "medium", "large"];
  const LABEL = { small: "Small", medium: "Medium", large: "Large" };

  const grams = (pop) => pop / (D.peoplePerTenthGram * 10);
  const fmtG = (g) => g.toFixed(1) + " g";
  const fmtN = (n) => n.toLocaleString("en-US");
  const citiesFor = (size) =>
    D.cities.filter((c) => ORDER.indexOf(c.size) <= ORDER.indexOf(size));

  // ---------- Oat calculator ----------
  const popInput = document.getElementById("popInput");
  const oatOutput = document.getElementById("oatOutput");
  const updateCalc = () => {
    const v = Math.max(0, Number(popInput.value) || 0);
    oatOutput.textContent = fmtG(grams(v));
  };
  popInput.addEventListener("input", updateCalc);
  updateCalc();

  // ---------- Size table ----------
  const tbody = document.querySelector("#cityTable tbody");
  const stats = document.getElementById("sizeStats");

  function renderTable(size) {
    const list = citiesFor(size);
    const totalPop = list.reduce((s, c) => s + c.pop, 0);
    stats.innerHTML = `
      <div class="stat"><b>${list.length}</b><span>cities</span></div>
      <div class="stat"><b>${fmtN(totalPop)}</b><span>people represented</span></div>
      <div class="stat"><b>${fmtG(grams(totalPop))}</b><span>total oatmeal</span></div>`;
    tbody.innerHTML = list
      .map(
        (c, i) => `<tr>
          <td class="muted">${i + 1}</td>
          <td>${c.name}</td>
          <td class="num">${fmtN(c.pop)}</td>
          <td class="num"><b>${fmtG(grams(c.pop))}</b></td>
          <td><span class="pill ${c.size === size && size !== "small" ? "new" : ""}">${LABEL[c.size]}</span></td>
        </tr>`
      )
      .join("");
  }

  function wireTabs(container, onPick) {
    const buttons = container.querySelectorAll("button[data-size]");
    buttons.forEach((b) =>
      b.addEventListener("click", () => {
        buttons.forEach((x) => x.setAttribute("aria-selected", String(x === b)));
        onPick(b.dataset.size);
      })
    );
    return (size) =>
      buttons.forEach((x) => x.setAttribute("aria-selected", String(x.dataset.size === size)));
  }

  wireTabs(document.querySelector("#sizes .tabs"), renderTable);
  renderTable("small");

  // ---------- Map ----------
  const map = L.map("leaflet", { scrollWheelZoom: false }).setView([34.15, -118.2], 9);
  L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
    maxZoom: 18,
  }).addTo(map);
  const layer = L.layerGroup().addTo(map);
  const caption = document.getElementById("mapCaption");

  function haversine(a, b) {
    const R = 6371, toR = Math.PI / 180;
    const dLat = (b.lat - a.lat) * toR, dLng = (b.lng - a.lng) * toR;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  // Minimum spanning tree (Prim's): the shortest set of links that connects every city.
  function previewNetwork(list) {
    const inTree = [0], edges = [];
    while (inTree.length < list.length) {
      let best = null;
      for (const i of inTree)
        for (let j = 0; j < list.length; j++) {
          if (inTree.includes(j)) continue;
          const d = haversine(list[i], list[j]);
          if (!best || d < best.d) best = { i, j, d };
        }
      inTree.push(best.j);
      edges.push([list[best.i], list[best.j], best.d]);
    }
    return edges;
  }

  function renderMap(size) {
    layer.clearLayers();
    const list = citiesFor(size);
    const byName = Object.fromEntries(D.cities.map((c) => [c.name, c]));
    const mold = (D.moldRoutes[size] || [])
      .map(([a, b]) => [byName[a], byName[b]])
      .filter(([a, b]) => a && b);

    let km = 0, links = 0;
    if (mold.length) {
      mold.forEach(([a, b]) => {
        km += haversine(a, b);
        L.polyline([[a.lat, a.lng], [b.lat, b.lng]], { color: "#b8860b", weight: 6, opacity: 0.9 }).addTo(layer);
      });
      links = mold.length;
      caption.textContent = `These are the routes the mold actually grew in the ${LABEL[size].toLowerCase()} trial.`;
    } else {
      const edges = previewNetwork(list);
      edges.forEach(([a, b, d]) => {
        km += d;
        L.polyline([[a.lat, a.lng], [b.lat, b.lng]], { color: "#6b8f71", weight: 3, dashArray: "6 6" }).addTo(layer);
      });
      links = edges.length;
      caption.textContent = `No mold results entered for this size yet. The dashed lines are a computer preview of the shortest network connecting these cities. Add mold routes in data.js to replace them.`;
    }

    const totalPop = list.reduce((s, c) => s + c.pop, 0);
    document.getElementById("mapStats").innerHTML = `
      <div class="stat"><b>${list.length}</b><span>stations</span></div>
      <div class="stat"><b>${links}</b><span>${mold.length ? "mold routes" : "preview links"}</span></div>
      <div class="stat"><b>≈${km.toFixed(0)} km</b><span>of track</span></div>
      <div class="stat"><b>${(totalPop / 1e6).toFixed(1)}M</b><span>people served</span></div>`;
    document.getElementById("bestBadge").hidden = D.mostEffective !== size;

    const stationList = document.getElementById("stationList");
    stationList.innerHTML = "";
    list.forEach((c) => {
      const g = grams(c.pop);
      const marker = L.circleMarker([c.lat, c.lng], {
        radius: Math.max(5, Math.sqrt(g) * 1.6),
        color: "#b8860b", weight: 2, fillColor: "#e8b417", fillOpacity: 0.85,
      })
        .bindTooltip(c.name, { permanent: list.length <= 20 || c.pop > 100000, direction: "right", className: "station-label", offset: [6, 0] })
        .bindPopup(`<b>${c.name}</b><br>Population: ${fmtN(c.pop)}<br>Oatmeal: ${fmtG(g)}`)
        .addTo(layer);

      const li = document.createElement("li");
      li.innerHTML = `<button type="button">${c.name}<span class="g">${fmtG(g)}</span></button>`;
      li.firstChild.addEventListener("click", () => {
        map.flyTo([c.lat, c.lng], 12, { duration: 0.8 });
        marker.openPopup();
        if (window.matchMedia("(max-width: 820px)").matches)
          document.getElementById("leaflet").scrollIntoView({ behavior: "smooth" });
      });
      stationList.appendChild(li);
    });

    lastBounds = L.latLngBounds(list.map((c) => [c.lat, c.lng])).pad(0.12);
    map.fitBounds(lastBounds);
  }

  let lastBounds = null;
  const startSize = D.mostEffective || "small";
  const selectMapTab = wireTabs(document.getElementById("mapTabs"), renderMap);
  selectMapTab(startSize);
  renderMap(startSize);

  // ---------- Page tabs (Metro Map / The Project) ----------
  const pages = document.querySelectorAll(".page");
  const pageLinks = document.querySelectorAll(".pagetabs a");

  function showPage(name, scrollTarget) {
    pages.forEach((p) => (p.hidden = p.dataset.page !== name));
    pageLinks.forEach((a) => a.setAttribute("aria-selected", String(a.dataset.page === name)));
    if (name === "map") {
      window.scrollTo(0, 0);
      // Leaflet must re-measure after its container becomes visible.
      setTimeout(() => { map.invalidateSize(); if (lastBounds) map.fitBounds(lastBounds); }, 0);
    } else if (scrollTarget) {
      scrollTarget.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }

  function route() {
    const id = location.hash.slice(1) || "map";
    if (id === "map") return showPage("map");
    if (id === "project") return showPage("project");
    const el = document.getElementById(id);
    if (el && el.closest("#page-project")) return showPage("project", el);
    showPage("map");
  }
  window.addEventListener("hashchange", route);
  route();

  // ---------- Results ----------
  const winner = document.getElementById("winner");
  winner.innerHTML = D.mostEffective
    ? `<h3>Most effective network</h3><p class="big">${LABEL[D.mostEffective]} (${citiesFor(D.mostEffective).length} cities)</p>`
    : `<h3>Most effective network</h3><p class="placeholder">To be decided once all three trials are done. Set <code>mostEffective</code> in data.js.</p>`;

  document.getElementById("trialCards").innerHTML = ORDER.map((s) => {
    const n = citiesFor(s).length;
    const routes = (D.moldRoutes[s] || []).length;
    return `<div class="card">
      <h3>${LABEL[s]} trial</h3>
      <p class="muted small">${n} cities · ${fmtG(grams(citiesFor(s).reduce((t, c) => t + c.pop, 0)))} oats · ${routes ? routes + " routes recorded" : "no routes recorded yet"}</p>
      <p class="placeholder">${D.trialNotes[s]}</p>
    </div>`;
  }).join("");
})();
