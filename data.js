// ===== SEUL FICHIER À MODIFIER =====
// Résultat (entre guillemets, à côté du prénom) :
//   ""        pas encore de résultat
//   "Q"       qualifié(e)          "Q 7.42"  avec la note
//   "E"       éliminé(e)           "E 6.90"
//   "1" "2" "3"... classement      "1 8.12"
// Préliminaire : dans "groupe", mettre 1 ou 2 (aire) quand vous la connaissez.
window.DATA = {
  titre: "Sélections Régionales IDF Poomsae",
  date: "2026-12-12",
  club: "",       // nom du club, affiché sur le site et les affiches
  message: "",    // annonce libre, ex. "Aire 1 : 20 min de retard"
  athletes: {
    charles: "Charles Nudelmann", doriane: "Doriane Bouillet", moussa: "Moussa Sissoko",
    pauline: "Pauline Junemann", lucie: "Lucie Fourtouill", swanny: "Swanny Martin", sey: "Sey-Ha Lee"
  },
  passages: [
    {cat:"Individuel U40 Femmes", phase:"Finale", aire:1, debut:"10:00", fin:"10:40", poomsae:"P10 / P11", res:{swanny:""}},
    {cat:"Individuel U40 Hommes", phase:"Demi-finale", aire:3, debut:"10:00", fin:"11:04", poomsae:"P9 / P12", res:{sey:"", moussa:""}},
    {cat:"Individuel U30 Femmes", phase:"Préliminaire", aire:0, debut:"10:40", fin:"12:19", poomsae:"P13 / P14", res:{doriane:"", pauline:"", lucie:""},
      groupe:{doriane:0, pauline:0, lucie:0}},
    {cat:"Individuel U30 Femmes", phase:"Demi-finale", aire:3, debut:"12:06", fin:"13:06", poomsae:"T7 / P12", res:{doriane:"", pauline:"", lucie:""}},
    {cat:"Individuel U30 Femmes", phase:"Finale", aire:3, debut:"14:06", fin:"14:38", poomsae:"P10 / T8", res:{doriane:"", pauline:"", lucie:""}},
    {cat:"Paire U50", phase:"Finale", aire:1, debut:"14:19", fin:"14:59", poomsae:"P12 / T8", res:{sey:"", swanny:""}},
    {cat:"Individuel U40 Hommes", phase:"Finale", aire:2, debut:"14:27", fin:"14:59", poomsae:"P10 / P11", res:{sey:"", moussa:""}},
    {cat:"Équipe U50 Hommes", phase:"Finale", aire:1, debut:"15:11", fin:"15:31", poomsae:"P15 / T8", res:{sey:"", charles:""}}
  ]
};
