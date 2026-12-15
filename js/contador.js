// 1) Enquadramento das fotos (ajustes salvos em js/posicoes.js)
(function () {
  var base = document.currentScript ? document.currentScript.src.replace(/js\/contador\.js.*$/, "") : "";
  var p = document.createElement("script"); p.src = base + "js/posicoes.js?v=" + Date.now().toString().slice(0, 7);
  p.onload = function () { aplicar(); };
  document.head.appendChild(p);
  function aplicar() {
    if (typeof POSICOES === "undefined") return;
    var go = function () {
      document.querySelectorAll("img[data-ari]").forEach(function (im) {
        var a = POSICOES[im.getAttribute("data-ari")]; if (!a) return;
        im.style.objectPosition = a.x + "% " + a.y + "%";
        im.style.transformOrigin = a.x + "% " + a.y + "%";
        im.style.transform = "scale(" + (a.z || 1) + ")";
      });
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
  }
})();
// 2) Contador de acessos (GoatCounter)
var GOATCOUNTER = "carolineleuchtenberger";
if (GOATCOUNTER && location.hostname.indexOf("github.io") >= 0) {
  var s = document.createElement("script");
  s.async = true; s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://" + GOATCOUNTER + ".goatcounter.com/count");
  document.head.appendChild(s);
}
