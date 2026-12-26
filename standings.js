(function () {
  // [code, Arabic name, played, won, drawn, lost, goals for, goals against] in ranking order
  var TEAMS = [
    ["CODM","النادي المكناسي",11,6,3,2,15,8],
    ["KACM","الكوكب المراكشي",11,6,3,2,11,8],
    ["FAR","الجيش الملكي",10,6,2,2,14,6],
    ["IRT","اتحاد طنجة",11,5,2,4,11,13],
    ["MAS","المغرب الفاسي",10,4,4,2,7,5],
    ["RSB","نهضة بركان",9,3,6,0,11,6],
    ["RCA","الرجاء الرياضي",9,4,3,2,13,10],
    ["WAC","الوداد الرياضي",10,4,3,3,12,10],
    ["HUSA","حسنية أكادير",11,4,3,4,18,17],
    ["FUS","الفتح الرباطي",11,3,5,3,9,8],
    ["WST","وداد تمارة",10,3,3,4,13,11],
    ["UTS","اتحاد تواركة",12,3,3,6,6,9],
    ["DHJ","الدفاع الجديدي",9,3,2,4,16,18],
    ["USAT","أمل تيزنيت",10,2,3,5,10,16],
    ["MAT","المغرب التطواني",12,1,4,7,4,15],
    ["RCAZ","نهضة الزمامرة",12,0,5,7,8,18]
  ];
  var TEXT = {
    fr: ["Classement","Équipe","Pts","J","G","N","P","BP","BC","Diff","En attente d’homologation des résultats"],
    en: ["Standings","Team","Pts","P","W","D","L","GF","GA","GD","Results awaiting official confirmation"],
    ar: ["الترتيب","الفريق","ن","لعب","ف","ت","خ","له","عليه","الفرق","في انتظار المصادقة على النتائج"]
  };

  var css = document.createElement("style");
  css.textContent =
    "#standings{padding:56px 6px;background:#171717;color:#fff;scroll-margin-top:72px}" +
    "#standings h2,#standings p{text-align:center}#standings p{color:#aaa;font-size:12px}" +
    "#standings table{width:100%;max-width:760px;margin:24px auto 0;border-collapse:collapse;font-size:12px}" +
    "#standings th,#standings td{padding:10px 2px;border-bottom:1px solid #333;text-align:center}" +
    "#standings th:nth-child(2),#standings td:nth-child(2){text-align:start}" +
    "#standings tr.rsb{background:#e27332;color:#171717;font-weight:700}";
  document.head.appendChild(css);

  var section = document.createElement("section");
  section.id = "standings";

  function draw() {
    var lang = (document.documentElement.lang || "en").slice(0, 2);
    var t = TEXT[lang] || TEXT.en;
    var head = ["#"].concat(t.slice(1, 10)).map(function (h) { return "<th>" + h + "</th>"; }).join("");
    var rows = TEAMS.map(function (r, i) {
      var diff = r[6] - r[7];
      var cells = [i + 1, lang === "ar" ? r[1] : r[0], r[3] * 3 + r[4], r[2], r[3], r[4], r[5], r[6], r[7],
        "<bdi dir='ltr'>" + diff + "</bdi>"];
      return "<tr" + (r[0] === "RSB" ? " class='rsb'" : "") + "><td>" + cells.join("</td><td>") + "</td></tr>";
    }).join("");
    section.innerHTML = "<h2>" + t[0] + "</h2><table><thead><tr>" + head +
      "</tr></thead><tbody>" + rows + "</tbody></table><p>" + t[10] + "</p>";
  }

  var match = document.querySelector(".match-section");
  var footer = document.querySelector("footer");
  if (match) match.parentNode.insertBefore(section, match);
  else if (footer) footer.parentNode.insertBefore(section, footer);
  else document.body.appendChild(section);

  draw();
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
