// Contador de acessos (GoatCounter). Para ligar, escreva entre as aspas o código da conta em goatcounter.com.
var GOATCOUNTER = "carolineleuchtenberger";
if (GOATCOUNTER && location.hostname.indexOf("github.io") >= 0) {
  var s = document.createElement("script");
  s.async = true; s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://" + GOATCOUNTER + ".goatcounter.com/count");
  document.head.appendChild(s);
}
