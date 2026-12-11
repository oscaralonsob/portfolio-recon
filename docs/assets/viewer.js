// Shared Leaflet viewer for every reconstruction.
// Usage in a project page: initViewer({ width: 640, height: 512 });
// Expects castle.png, certainty.png and hotspots.json next to the page.
function initViewer(opts) {
  var W = opts.width, H = opts.height;
  var image = opts.image || "castle.png";
  var overlay = opts.overlay || "certainty.png";
  var hotspotsUrl = opts.hotspots || "hotspots.json";

  if (typeof L === "undefined") {
    document.getElementById("map").style.display = "none";
    document.getElementById("fallback").style.display = "block";
    return;
  }

  var map = L.map("map", { crs: L.CRS.Simple, minZoom: -1, maxZoom: 4, zoomSnap: 0.5, attributionControl: false });
  var bounds = [[0, 0], [H, W]];
  L.imageOverlay(image, bounds).addTo(map);
  var certainty = L.imageOverlay(overlay, bounds);
  map.fitBounds(bounds);
  map.setMaxBounds([[-H * 0.5, -W * 0.5], [H * 1.5, W * 1.5]]);

  var legend = L.control({ position: "bottomright" });
  legend.onAdd = function () {
    var d = L.DomUtil.create("div", "legend");
    d.innerHTML = '<i style="background:#28a05a"></i>Documented<br>' +
                  '<i style="background:#e68c28"></i>Inferred<br>' +
                  '<i style="background:#c83c3c"></i>Invented';
    return d;
  };

  var toggle = document.getElementById("certainty");
  if (toggle) {
    toggle.addEventListener("change", function (e) {
      if (e.target.checked) { certainty.addTo(map); legend.addTo(map); }
      else { map.removeLayer(certainty); map.removeControl(legend); }
    });
  }

  // Hotspots use image pixel coordinates (x from the left, y from the top), as Aseprite shows them.
  fetch(hotspotsUrl)
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var sources = data.sources || {};
      (data.hotspots || []).forEach(function (h) {
        var src = sources[h.source] || {};
        var html = '<div class="popup-title">' + h.title + '</div>' +
                   (h.note ? '<div>' + h.note + '</div>' : '') +
                   (src.url ? '<div><a href="' + src.url + '" target="_blank" rel="noopener">' + (src.title || h.source) + '</a></div>' : '') +
                   '<span class="tag ' + h.certainty + '">' + h.certainty + '</span>';
        L.circleMarker([H - h.y, h.x], { radius: 7, color: "#8a3b12", weight: 2, fillColor: "#fff", fillOpacity: 0.85 })
          .bindPopup(html).addTo(map);
      });
    })
    .catch(function () { /* the page still works without hotspots */ });
}
