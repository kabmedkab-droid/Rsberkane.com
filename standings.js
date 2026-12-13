(function () {
  // [team, played, goals for, goals against, points] — edit after each match day
  var TEAMS = [
    ["COD Meknes",9,14,6,20],["Kawkab Marrakech",9,11,8,19],["Wydad AC",8,10,7,14],
    ["IR Tanger",9,9,9,14],["Raja Casablanca",8,9,8,12],["Agadir",10,16,16,12],
    ["RS Berkane",7,7,4,11],["FAR Rabat",7,9,6,11],["Widad Temara",9,12,10,11],
    ["Maghreb Fez",7,6,5,11],["Difaa El Jadidi",8,16,16,11],["Union Touarga",9,6,7,11],
    ["FUS Rabat",9,7,8,10],["Amal Tiznit",9,10,14,9],["Moghreb Tetouan",10,4,12,7],["Renaissance Zemamra",10,8,18,3]
  ];
  var TEXT = {
    fr: ["Classement", "Équipe", "J", "Buts", "Pts"],
    en: ["Standings", "Team", "P", "Goals", "Pts"],
    ar: ["الترتيب", "الفريق", "لعب", "الأهداف", "النقاط"]
  };

  var css = document.createElement("style");
  css.textContent =
    "#standings{padding:60px 16px;background:#171717;color:#fff;scroll-margin-top:72px}" +
    "#standings h2{text-align:center;margin:0 0 24px}" +
    "#standings table{width:100%;max-width:720px;margin:0 auto;border-collapse:collapse;font-size:14px}" +
    "#standings th,#standings td{padding:11px 6px;border-bottom:1px solid #333;text-align:center}" +
    "#standings th:nth-child(2),#standings td:nth-child(2){text-align:start}" +
    "#standings tr.rsb{background:#e27332;color:#171717;font-weight:700}";
  document.head.appendChild(css);

  var section = document.createElement("section");
  section.id = "standings";

  function draw() {
    var lang = (document.documentElement.lang || "en").slice(0, 2);
    var t = TEXT[lang] || TEXT.en;
    var rows = TEAMS.map(function (r, i) {
      return "<tr" + (r[0] === "RS Berkane" ? " class='rsb'" : "") + "><td>" + (i + 1) +
        "</td><td><bdi>" + r[0] + "</bdi></td><td>" + r[1] +
        "</td><td><bdi dir='ltr'>" + r[2] + ":" + r[3] + "</bdi></td><td>" + r[4] + "</td></tr>";
    }).join("");
    section.innerHTML = "<h2>" + t[0] + "</h2><table><thead><tr><th>#</th><th>" + t[1] +
      "</th><th>" + t[2] + "</th><th>" + t[3] + "</th><th>" + t[4] +
      "</th></tr></thead><tbody>" + rows + "</tbody></table>";
  }

  var match = document.querySelector(".match-section");
  var footer = document.querySelector("footer");
  if (match) match.parentNode.insertBefore(section, match);
  else if (footer) footer.parentNode.insertBefore(section, footer);
  else document.body.appendChild(section);

  draw();
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
