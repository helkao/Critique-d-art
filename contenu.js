const LIVRE = {
  titre: "Atlas des nuages",
  contenu: [
    { type: "titre", texte: "Atlas des nuages, un livre à feuilleter" },

    { type: "texte", texte:
      "Écris ici ton texte, aussi long que tu veux. Il se coupera automatiquement en pages.\n\n" +
      "Une ligne vide crée un nouveau paragraphe. Tu peux mettre du **gras** et de l’*italique*." },

    // image sur la page de gauche, légende sur la page de droite
    { type: "image", src: "images/cumulus.jpg", alt: "Un cumulus",
      legende: "**cumulus**\n*Cumulus humilis*, 1 500 m." },

    { type: "texte", texte: "Le texte peut reprendre après une image." }
  ]
};
