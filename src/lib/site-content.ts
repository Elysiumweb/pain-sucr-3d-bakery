// Contenu public de l'établissement (fiche Google, annuaires, presse locale).
export const shop = {
  name: "Pain Sucré",
  street: "79 Rue Sommeville",
  city: "77380 Combs-la-Ville",
  phone: "09 63 53 39 98",
  phoneHref: "tel:+33963533998",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Pain+Sucr%C3%A9+79+Rue+Sommeville+77380+Combs-la-Ville",
  rating: "4,7",
  reviewCount: 208,
};

export const hours = [
  { day: "Lundi", slots: "Fermé", closed: true },
  { day: "Mardi", slots: "6h45 – 19h30", closed: false },
  { day: "Mercredi", slots: "6h45 – 19h30", closed: false },
  { day: "Jeudi", slots: "6h45 – 19h30", closed: false },
  { day: "Vendredi", slots: "6h45 – 19h30", closed: false },
  { day: "Samedi", slots: "7h – 13h · 15h30 – 19h30", closed: false },
  { day: "Dimanche", slots: "7h – 13h", closed: false },
];

export const awards = [
  "Papilles d'Or 2025",
  "La Meilleure Boulangerie de France · 2022",
  "Vice-champion de la meilleure pâtisserie de l'Essonne 2024",
  "Levain naturel",
  "Fait maison",
  "Produits de saison",
  "Créations sans gluten",
];

export const reviews = [
  {
    author: "Souheil C.",
    text: "Sans hésiter, la meilleure boulangerie que je connaisse ! Tout est excellent : le pain, les viennoiseries, les pâtisseries… on sent la qualité et le savoir-faire dans chaque produit.",
  },
  {
    author: "Alan L.",
    text: "Il y a pas mal de variétés de pains, qui sont tous excellents. J'adore particulièrement leur pain au roquefort et leurs baguettes apéro.",
  },
  {
    author: "Alex",
    text: "Petite boulangerie très mignonne et accueillante, avec une vitrine qui donne vraiment envie ! Les produits sont de qualité et tout était très bon.",
  },
  {
    author: "Laurent P.",
    text: "On retourne aux vrais plaisirs de la boulangerie-pâtisserie ! Une vraie croûte craquante et une mie qui révèle le bon travail effectué.",
  },
];

export const services = [
  "Vente à emporter",
  "Formules déjeuner",
  "Accès PMR",
  "Carte & sans contact",
  "Titres-restaurant",
  "Stationnement gratuit dans la rue",
];
