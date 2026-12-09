/* ============================================================
   CONFIGURATION : seul fichier à modifier pour la plupart des changements
   ============================================================ */
window.SITE_CONFIG = {
  // Début et fin de l'événement (heure du Maroc, UTC+1 en décembre)
  debut: "2026-12-12T13:00:00+01:00",
  fin:   "2026-12-12T17:30:00+01:00",

  // Dimanche : culte et remise des cadeaux (laissez "heure" vide tant qu'elle n'est pas fixée)
  dimanche: { date: "2026-12-13", heure: "" },

  // Texte envoyé quand quelqu'un partage l'invitation (le lien est ajouté automatiquement)
  messageInvitation: "Tu viens d’arriver à Kénitra, ou tu connais quelqu’un dans ce cas ? Le Weekend des Nouveaux, c’est samedi 12 décembre dès 13h00 au 32 rue Mohamed El Amraoui : concours culinaire, ateliers, jeux, repas et plein de rencontres. Tu peux confirmer ta présence ici :",

  lieu: {
    nom: "Église Évangélique au Maroc, paroisse de Kénitra",
    adresse: "32 rue Mohamed El Amraoui, Kénitra"
  },

  // Numéros WhatsApp des organisateurs (ceux de l'affiche)
  contacts: [
    { affichage: "+212 657 168 298", wa: "212657168298" },
    { affichage: "+212 669 687 644", wa: "212669687644" }
  ],

  // URL du script Google Apps Script (voir GUIDE-INSTALLATION.md, étape 3)
  // Exemple : "https://script.google.com/macros/s/AKfycb.../exec"
  sheetEndpoint: "https://script.google.com/macros/s/AKfycbxlb-GwSKBqgAVLYuux5916YV3WwNRhL5aqPNcRy4Xi6vzMetkbKYTwyjZZniFGGKpk/exec",

  // Réseaux sociaux : laissez vide pour masquer l'icône
  reseaux: { facebook: "", instagram: "", tiktok: "" },

  // Référents par établissement du campus universitaire de Kénitra
  // Ajoutez un prénom dans "referent" quand il est connu.
  etablissements: [
    { nom: "ENSA",                 detail: "École nationale des sciences appliquées", referent: "Joyce" },
    { nom: "ENCG",                 detail: "École nationale de commerce et de gestion", referent: "" },
    { nom: "Faculté des Sciences", detail: "",                                          referent: "Farida" },
    { nom: "Faculté de Droit",     detail: "",                                          referent: "" },
    { nom: "Faculté des Lettres",  detail: "",                                          referent: "Nestor" },
    { nom: "OFPPT",                detail: "Formation professionnelle",                 referent: "" },
    { nom: "ISPITS",               detail: "Sciences infirmières",                      referent: "Dahana" }
  ]
};
