(function () {
  var el = document.getElementById('mapa') || document.getElementById('minimapa');
  if (!el || typeof L === 'undefined') return;
  var naPagina = typeof GRUPO !== 'undefined';
  var base = naPagina ? '' : 'grupo/';
  var map = L.map(el, { scrollWheelZoom: !naPagina, zoomSnap: 0.25, attributionControl: true });
  var sat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 17, attribution: 'Imagem: Esri, Maxar, Earthstar Geographics'
  });
  var osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 17, attribution: '&copy; colaboradores do OpenStreetMap'
  });
  sat.addTo(map);
  if (!naPagina) L.control.layers({ 'Satélite': sat, 'Mapa': osm }, null, { position: 'topright' }).addTo(map);
  L.control.scale({ imperial: false }).addTo(map);

  var lago = L.polygon(DADOS.lago, { color: '#8fd3ff', weight: 2, fillColor: '#2b7bb9', fillOpacity: 0.25, interactive: false }).addTo(map);
  var rotulados = {};
  DADOS.igarapes.forEach(function (ig) {
    L.polyline(ig.c, { color: '#9fe3ff', weight: naPagina ? 2 : 3, opacity: 0.95, interactive: false }).addTo(map);
    if (!rotulados[ig.nome] && !naPagina) {
      rotulados[ig.nome] = true;
      var p = ig.c[Math.floor(ig.c.length * (ig.nome === 'Urumutum' ? 0.2 : 0.55))];
      L.marker(p, { interactive: false, icon: L.divIcon({ className: 'ig-label', html: '<span>Igarapé ' + ig.nome + '</span>', iconSize: null }) }).addTo(map);
    }
  });
  if (!naPagina) {
    L.marker([-2.553, -64.700], { interactive: false, icon: L.divIcon({ className: 'lago-label', html: '<span>Lago Amanã</span>', iconSize: null }) }).addTo(map);
    var g1 = DADOS.grupos.filter(function (g) { return g.code === 'G1'; })[0];
    if (g1) L.marker([g1.areas[0].lat - 0.012, g1.areas[0].lon + 0.01], { interactive: false, icon: L.divIcon({ className: 'ig-label', html: '<span>Igarapé Calafate</span>', iconSize: null }) }).addTo(map);
  }

  var bounds = L.latLngBounds([]);
  DADOS.grupos.forEach(function (g) {
    var meu = naPagina && g.code === GRUPO;
    if (naPagina && !meu) return;
    g.areas.forEach(function (a, k) {
      var c = L.circle([a.lat, a.lon], {
        radius: a.raio, color: '#ffffff', weight: meu ? 3 : 1.5, fillColor: g.cor, fillOpacity: meu ? 0.45 : 0.6
      }).addTo(map);
      bounds.extend(L.latLng(a.lat, a.lon).toBounds(a.raio * 2));
      if (!naPagina) {
        c.bindTooltip('<b>' + g.code + '</b> · ' + g.nome + '<br>' + g.n + ' indivíduos · clique para abrir', { sticky: true });
        c.on('click', function () { window.location.href = base + g.code + '.html'; });
        if (k === 0) L.marker([a.lat, a.lon], { icon: L.divIcon({ className: 'g-label', html: '<a href="' + base + g.code + '.html" style="background:' + g.cor + '">' + g.code + '</a>', iconSize: null }) }).addTo(map);
      }
    });
  });
  if (naPagina) {
    bounds.extend(lago.getBounds().getCenter());
    map.fitBounds(bounds, { padding: [20, 20], maxZoom: 13 });
  } else {
    map.fitBounds(bounds.extend(lago.getBounds()), { padding: [10, 10] });
  }
})();
