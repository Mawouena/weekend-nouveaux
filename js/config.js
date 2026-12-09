/* ============================================================
   CONFIGURATION : seul fichier à modifier pour la plupart des changements
   ============================================================ */
window.SITE_CONFIG = {
  // Début et fin de l'événement (heure du Maroc, UTC+1 en décembre)
  debut: "2026-12-12T13:00:00+01:00",
  fin:   "2026-12-12T17:30:00+01:00",

  // Dimanche : culte dès 10h, remise de prix et cadeaux
  dimanche: { debut: "2026-12-13T10:00:00+01:00" },

  // Texte envoyé quand quelqu'un partage l'invitation (le lien est ajouté automatiquement)
  messageInvitation: "Tu viens d’arriver à Kénitra, ou tu connais quelqu’un dans ce cas ? Ce samedi 12 décembre à 13h00, au centre-ville : concours culinaire, ateliers, jeux et repas. Confirme ta présence ici :",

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
  sheetEndpoint: "",

  // Réseaux sociaux : laissez vide pour masquer l'icône
  reseaux: { facebook: "", instagram: "", tiktok: "" },

  // Établissements du campus universitaire de Kénitra (le texte "referent" s'affiche sous chaque nom, sans nom de personne)
  etablissements: [
    { nom: "ENSA",                 detail: "École nationale des sciences appliquées",   referent: "Une référente sera là" },
    { nom: "ENCG",                 detail: "École nationale de commerce et de gestion", referent: "Un référent sera là" },
    { nom: "Faculté des Sciences", detail: "",                                          referent: "Une référente sera là" },
    { nom: "Faculté de Droit",     detail: "",                                          referent: "Un référent sera là" },
    { nom: "Faculté des Lettres",  detail: "",                                          referent: "Un référent sera là" },
    { nom: "OFPPT",                detail: "Formation professionnelle",                 referent: "Un référent sera là" },
    { nom: "ISPITS",               detail: "Sciences infirmières",                      referent: "Un référent sera là" }
  ]
};
