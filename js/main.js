(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};
  var $ = function (id) { return document.getElementById(id); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var debut = new Date(C.debut), fin = new Date(C.fin);
  var mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.lieu.adresse);
  var pageUrl = location.href.split("#")[0].split("?")[0];

  /* ---------- Compte à rebours ---------- */
  function pad(n) { return String(n).padStart(2, "0"); }
  function tick() {
    var now = new Date(), diff = debut - now, note = $("cd-note");
    if (diff <= 0) {
      ["cd-d", "cd-h", "cd-m", "cd-s"].forEach(function (id) { $(id).textContent = "00"; });
      note.textContent = now < fin ? "C’est maintenant, viens vite !" : "Merci à toutes et à tous d’être venus.";
      return;
    }
    var s = Math.floor(diff / 1000);
    $("cd-d").textContent = pad(Math.floor(s / 86400));
    $("cd-h").textContent = pad(Math.floor(s % 86400 / 3600));
    $("cd-m").textContent = pad(Math.floor(s % 3600 / 60));
    $("cd-s").textContent = pad(s % 60);
    note.textContent = diff < 86400000 ? "C’est demain, ou même aujourd’hui !" : "";
  }
  tick(); setInterval(tick, 1000);

  /* ---------- Photos facultatives : si le fichier existe, il remplace le visuel de remplacement ---------- */
  $$("[data-photo]").forEach(function (el) {
    var img = new Image();
    img.onload = function () {
      img.alt = el.getAttribute("data-alt") || ""; img.loading = "lazy";
      img.width = img.naturalWidth; img.height = img.naturalHeight;
      el.replaceWith(img);
    };
    img.src = el.getAttribute("data-photo");
  });

  /* ---------- Contenu issu de la configuration ---------- */
  $("adresse").textContent = C.lieu.adresse;
  $("foot-addr").textContent = C.lieu.adresse;
  $("itineraire").href = mapsUrl;
  $$("[data-map]").forEach(function (a) { a.href = mapsUrl; });

  var contacts = $("contacts");
  C.contacts.forEach(function (c, i) {
    if (i) contacts.appendChild(document.createTextNode(" / "));
    var a = document.createElement("a");
    a.href = "https://wa.me/" + c.wa; a.target = "_blank"; a.rel = "noopener";
    a.textContent = c.affichage; contacts.appendChild(a);
  });
  contacts.appendChild(document.createTextNode(" (WhatsApp)"));

  var list = $("school-list"), dl = $("formations");
  C.etablissements.forEach(function (e) {
    var li = document.createElement("li");
    var b = document.createElement("b"); b.textContent = e.nom; li.appendChild(b);
    if (e.detail) { var d = document.createElement("span"); d.textContent = e.detail; li.appendChild(d); }
    if (e.referent) { var r = document.createElement("em"); r.textContent = e.referent; li.appendChild(r); }
    list.appendChild(li);
    var o = document.createElement("option"); o.value = e.nom; dl.appendChild(o);
  });

  var social = $("social"), labels = { facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok" };
  Object.keys(C.reseaux || {}).forEach(function (k) {
    if (!C.reseaux[k]) return;
    var a = document.createElement("a"); a.href = C.reseaux[k]; a.target = "_blank"; a.rel = "noopener"; a.textContent = labels[k];
    social.appendChild(a);
  });

  /* ---------- Partage : encourager à transférer l'invitation ---------- */
  var shareText = C.messageInvitation + " " + pageUrl;
  $("invite-preview").textContent = shareText;

  function waShare() { window.open("https://wa.me/?text=" + encodeURIComponent(shareText), "_blank", "noopener"); }
  function share() {
    if (navigator.share) {
      navigator.share({ title: "Weekend des Nouveaux", text: C.messageInvitation, url: pageUrl }).catch(function () {});
    } else { waShare(); }
  }
  $$("[data-share]").forEach(function (b) { b.addEventListener("click", share); });

  var invStatus = $("inv-status");
  function say(msg) { invStatus.textContent = msg; setTimeout(function () { if (invStatus.textContent === msg) invStatus.textContent = ""; }, 4000); }
  $("inv-wa").addEventListener("click", waShare);
  $("inv-copy").addEventListener("click", function () {
    var done = function () { say("Lien copié. Colle-le dans une conversation."); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareText).then(done, function () { say("Copie impossible, sélectionne le texte ci-dessus."); });
    } else { say("Copie impossible, sélectionne le texte ci-dessus."); }
  });
  $("inv-poster").addEventListener("click", function () {
    fetch("assets/img/affiche.jpg").then(function (r) { return r.blob(); }).then(function (blob) {
      var file = new File([blob], "affiche-weekend-des-nouveaux.jpg", { type: "image/jpeg" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        return navigator.share({ files: [file], text: shareText });
      }
      say("Ton appareil ne partage pas l’image directement : utilise « Télécharger l’affiche ».");
    }).catch(function () { say("Partage annulé ou impossible. Essaie « Télécharger l’affiche »."); });
  });

  // Bouton flottant : visible après le haut de page, caché quand on est déjà sur les zones de partage ou de formulaire
  var fab = $("fab"), hideZones = 0;
  window.addEventListener("scroll", function () { fab.hidden = window.scrollY < 700 || hideZones > 0; }, { passive: true });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { hideZones += e.isIntersecting ? 1 : -1; });
      hideZones = Math.max(0, hideZones);
      fab.hidden = window.scrollY < 700 || hideZones > 0;
    });
    io.observe($("inviter")); io.observe($("confirmer"));
  }

  /* ---------- Agenda (.ics) ---------- */
  function icsFile(avecDimanche) {
    function f(d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
    var loc = (C.lieu.nom + ", " + C.lieu.adresse).replace(/,/g, "\\,");
    var ev = ["BEGIN:VEVENT", "UID:wn-samedi-2026@eeamk", "DTSTAMP:" + f(new Date()), "DTSTART:" + f(debut), "DTEND:" + f(fin),
      "SUMMARY:Weekend des Nouveaux", "LOCATION:" + loc, "DESCRIPTION:Concours culinaire\\, ateliers\\, jeux\\, prestations et rencontres.", "END:VEVENT"];
    if (avecDimanche && C.dimanche) {
      var ds = new Date(C.dimanche.debut), de = new Date(ds.getTime() + 2 * 3600000);
      ev = ev.concat(["BEGIN:VEVENT", "UID:wn-dimanche-2026@eeamk", "DTSTAMP:" + f(new Date()), "DTSTART:" + f(ds),
        "DTEND:" + f(de), "SUMMARY:Culte, remise de prix et cadeaux", "LOCATION:" + loc, "END:VEVENT"]);
    }
    var txt = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Weekend des Nouveaux//FR"].concat(ev, ["END:VCALENDAR"]).join("\r\n");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([txt], { type: "text/calendar" }));
    a.download = "weekend-des-nouveaux.ics"; document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- Onglets nouveau / ancien ---------- */
  var tabs = $$('[role="tab"]');
  function openTab(type, focus) {
    tabs.forEach(function (t) {
      var on = t.id === "tab-" + type;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      $(t.getAttribute("aria-controls")).hidden = !on;
      if (on && focus) t.focus();
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { openTab(t.id.replace("tab-", "")); });
    t.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault(); openTab(tabs[(i + 1) % tabs.length].id.replace("tab-", ""), true);
      }
    });
  });
  $$("[data-tab]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault(); openTab(a.getAttribute("data-tab"));
      $("confirmer").scrollIntoView({ behavior: "smooth" });
    });
  });
  function fromHash() {
    var m = location.hash.match(/^#tab-(nouveau|ancien)$/);
    if (m) openTab(m[1]);
  }
  window.addEventListener("hashchange", fromHash); fromHash();

  /* ---------- Formulaires ---------- */
  function waFallback(type, v) {
    var lignes = ["Bonjour, " + (type === "ancien" ? "je suis ancien de l’EEAMK et je veux préparer un cadeau pour un nouveau." : "je suis nouveau et je confirme ma présence au Weekend des Nouveaux."),
      "Nom : " + v.nom, "Prénom : " + v.prenom, "Nationalité : " + v.nationalite, "WhatsApp : " + v.whatsapp];
    if (type === "ancien") {
      lignes.push("Ancien depuis : " + v.anciennete, "Subvention : " + v.subvention);
    } else {
      lignes.push("Formation : " + v.formation, "Cadeau : " + v.cadeau);
      if (v.attentes) lignes.push("Attentes : " + v.attentes);
    }
    lignes.push("Samedi : " + v.samedi, "Dimanche (culte) : " + v.dimanche);
    return "https://wa.me/" + C.contacts[0].wa + "?text=" + encodeURIComponent(lignes.join("\n"));
  }

  function successText(type, v) {
    if (type === "ancien") {
      return "Les organisateurs te contactent sur WhatsApp pour te présenter ton nouveau." +
        (v.subvention === "Oui" ? " Ta demande de subvention est bien enregistrée." : "");
    }
    var t = "On t’attend samedi 12 décembre dès 13h00, au 32 rue Mohamed El Amraoui.";
    if (v.cadeau === "Oui") {
      t += v.dimanche === "Oui"
        ? " Tu es sur la liste pour un cadeau préparé par un ancien : remise éventuelle dimanche 13 décembre, au culte dès 10h."
        : " Tu es sur la liste des cadeaux : viens au culte du dimanche 13 décembre, dès 10h.";
    }
    return t;
  }

  $$("form[data-type]").forEach(function (form) {
    var type = form.getAttribute("data-type");
    var status = form.querySelector(".form-status"), btn = form.querySelector('button[type="submit"]');
    var label = btn.textContent;
    var panel = form.parentNode, box = panel.querySelector(".success");

    $$("[data-ics]", box).forEach(function (b) { b.addEventListener("click", function () { icsFile(box.getAttribute("data-sunday") === "1"); }); });

    function showSuccess(v) {
      box.querySelector("[data-title]").textContent = (type === "ancien" ? "Merci" : "C’est noté") + (v.prenom ? ", " + v.prenom : "") + " !";
      box.querySelector("[data-text]").textContent = successText(type, v);
      box.setAttribute("data-sunday", v.dimanche === "Oui" ? "1" : "0");
      form.hidden = true; var intro = panel.querySelector(".panel-intro"); if (intro) intro.hidden = true;
      box.hidden = false; box.classList.add("show");
      box.focus({ preventScroll: true });
      box.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      status.className = "form-status"; status.textContent = "";
      var ok = true, first = null;
      $$("input[required],select[required]", form).forEach(function (f) {
        f.classList.remove("invalid");
        var v = f.value.trim(), bad = !v;
        if (f.name === "whatsapp" && v && v.replace(/\D/g, "").length < 8) bad = true;
        if (bad) { f.classList.add("invalid"); ok = false; if (!first) first = f; }
      });
      $$("fieldset[data-required]", form).forEach(function (fs) {
        fs.classList.remove("invalid");
        if (!fs.querySelector("input:checked")) { fs.classList.add("invalid"); ok = false; if (!first) first = fs.querySelector("input"); }
      });
      if (!ok) {
        status.className = "form-status err";
        status.textContent = "Il manque des réponses : vérifie les champs en rouge. Pour WhatsApp, indique ton numéro avec l’indicatif, par exemple +212…";
        first.focus(); return;
      }

      var fd = new FormData(form), values = {};
      fd.forEach(function (v, k) { values[k] = String(v).trim(); });
      if (values.website) { showSuccess(values); return; } // robot : on fait semblant

      if (!C.sheetEndpoint) {
        status.className = "form-status err";
        status.innerHTML = "L’inscription en ligne n’est pas encore activée. <a target=\"_blank\" rel=\"noopener\" href=\"" + waFallback(type, values) + "\">Envoie-nous tes infos sur WhatsApp</a>.";
        return;
      }

      btn.disabled = true; btn.textContent = "Envoi en cours…";
      var body = new URLSearchParams(); fd.forEach(function (v, k) { body.append(k, v); });
      fetch(C.sheetEndpoint, { method: "POST", mode: "no-cors", body: body })
        .then(function () { showSuccess(values); })
        .catch(function () {
          status.className = "form-status err";
          status.innerHTML = "L’envoi a échoué (connexion ?). Réessaie, ou <a target=\"_blank\" rel=\"noopener\" href=\"" + waFallback(type, values) + "\">envoie-nous tes infos sur WhatsApp</a>.";
        })
        .finally(function () { btn.disabled = false; btn.textContent = label; });
    });
  });
})();
