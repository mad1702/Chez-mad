/* ==========================================================================
   CHEZMAD — Données catégories & produits
   Structure pensée pour être facilement étendue (ajout futur de produits,
   témoignages, blog...) : chaque produit référence juste un id de catégorie.
   ========================================================================== */

const CATEGORIES = [
  { id: "chaussures", label: "Chaussures",          icon: "shoe",     color: "var(--cat-1)" },
  { id: "sacs",        label: "Sacs",                icon: "bag",      color: "var(--cat-2)" },
  { id: "accessoires", label: "Accessoires",         icon: "gem",      color: "var(--cat-3)" },
  { id: "parfums",     label: "Parfums",              icon: "perfume",  color: "var(--cat-4)" },
  { id: "cosmetiques", label: "Cosmétiques",          icon: "makeup",   color: "var(--cat-5)" },
  { id: "gadgets",     label: "Gadgets",               icon: "gadget",   color: "var(--cat-6)" },
  { id: "cuisine",     label: "Ustensiles de cuisine", icon: "kitchen",  color: "var(--cat-7)" },
  { id: "gourdes",     label: "Gourdes & bouteilles",  icon: "bottle",   color: "var(--cat-8)" },
];

/*
  Champ "image" (optionnel) : chemin vers ta vraie photo, ex. "images/sandales-tressees.jpg".
  Si tu ne mets rien (ou si le fichier n'existe pas), une icône de secours s'affiche
  automatiquement à la place — tu peux donc ajouter tes photos une par une, sans rien casser.
*/
const PRODUCTS = [
  // Chaussures
  { id: 1, cat: "chaussures",  price: 5000, image: "images/chaussures-1.jpg" },
  { id: 2, cat: "chaussures",  price: 3500, image: "images/chaussures-2.jpg" },
  { id: 3, cat: "chaussures",  price: 5000, image: "images/chaussures-3.jpg" },
  // Sacs 
  { id: 4, cat: "sacs",  price: 6000, image: "images/sacs-1.jpg" },
  { id: 5, cat: "sacs",  price: 9500, image: "images/sacs-2.jpg" },
  { id: 6, cat: "sacs",  price: 13500, image: "images/sacs-3.jpg" },
  // Accessoires
  { id: 7, cat: "accessoires", name: "Montre minimaliste", price: 10000, image: "images/accessoires-1.jpg" },
  { id: 8, cat: "accessoires", name: "Parure bijoux dorés", price: 6500, image: "images/accessoires-2.jpg" },
  { id: 9, cat: "accessoires", name: "Lunettes de soleil tendance", price: 5000, image: "images/accessoires-3.jpg" },
  // Parfums
  { id: 10, cat: "parfums", name: "Eau de parfum \"Ambre Doux\"", price: 9000, image: "images/parfums-1.jpg" },
  { id: 11, cat: "parfums", name: "Brume corporelle fleurie", price: 4500, image: "images/parfums-2.jpg" },
  { id: 12, cat: "parfums", name: "Coffret parfum duo", price: 14000, image: "images/parfums-3.jpg" },
  // Cosmétiques
  { id: 13, cat: "cosmetiques", name: "Palette teint & lumière", price: 7500, image: "images/cosmetiques-1.jpg" },
  { id: 14, cat: "cosmetiques", name: "Set pinceaux maquillage", price: 6000, image: "images/cosmetiques-2.jpg" },
  { id: 15, cat: "cosmetiques", name: "Sérum éclat visage", price: 5500, image: "images/cosmetiques-3.jpg" },
  // Gadgets
  { id: 16, cat: "gadgets", name: "Mini enceinte Bluetooth", price: 8000, image: "images/gadgets-1.jpg" },
  { id: 17, cat: "gadgets", name: "Powerbank 10 000 mAh", price: 9500, image: "images/gadgets-2.jpg" },
  { id: 18, cat: "gadgets", name: "Lampe LED rechargeable", price: 4000, image: "images/gadgets-3.jpg" },
  // Cuisine
  { id: 19, cat: "cuisine", name: "Set de couteaux inox", price: 9000, image: "images/cuisine-1.jpg" },
  { id: 20, cat: "cuisine", name: "Moules pâtisserie silicone", price: 4500, image: "images/cuisine-2.jpg" },
  { id: 21, cat: "cuisine", name: "Balance de cuisine digitale", price: 6500, image: "images/cuisine-3.jpg" },
  // Gourdes
  { id: 22, cat: "gourdes", name: "Gourde isotherme 750ml", price: 5500, image: "images/gourdes-1.jpg" },
  { id: 23, cat: "gourdes", name: "Bouteille verre infuseur", price: 4800, image: "images/gourdes-2.jpg" },
  { id: 24, cat: "gourdes", name: "Set 2 gourdes sport", price: 7000, image: "images/gourdes-3.jpg" },
];

function catById(id){ return CATEGORIES.find(c => c.id === id); }
function fmtFCFA(n){ return n.toLocaleString("fr-FR") + " FCFA"; }
