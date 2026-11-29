# Velora — exemple de site pour restaurant gastronomique

Site vitrine haut de gamme, présenté comme exemple aux clients Novara.

## Sections
Accueil plein écran · La Maison · Citation · Menus dégustation · Le Chef · Galerie · Avis · Réservation · Infos pratiques

## Fichiers
- `assets/logo.svg` : logo complet (monogramme + nom) · `assets/emblem.svg` / `favicon.svg` : monogramme seul
- `index.html` : la page
- `styles.css` : CSS Tailwind compilé (prêt pour la production)
- `assets/img/` : photos (hébergées avec le site)
- `tailwind.config.js` / `input.css` : sources du CSS

## Personnaliser pour un client
1. Textes, menus, prix, chef, adresse, horaires : dans `index.html`
2. Photos : remplacer les fichiers de `assets/img/` en gardant les mêmes noms
3. Couleur d'accent (or) : `gold` dans `tailwind.config.js`
4. Après modification des classes, recompiler :
   `npx tailwindcss@3 -i input.css -o styles.css --minify`
5. Formulaires : actuellement en démo (message de confirmation). À brancher sur un outil de réservation (TheFork, Zenchef…) ou un service de formulaires (Formspree, Netlify Forms).

## Contenu fictif
Nom, chef, menus, avis, adresse et téléphone sont inventés pour la démonstration.

## Crédits photos
Photos issues d'Unsplash (licence Unsplash : usage gratuit, y compris commercial).
Pour un client réel, privilégier ses propres photos.

| Fichier | Photo Unsplash |
|---|---|
| hero.jpg | photo-1414235077428-338989a2e8c0 |
| salle.jpg | photo-1550966871-3ed3cdb5ed0c |
| assiette.jpg | photo-1467003909585-2f8a72700288 |
| chef.jpg | photo-1577219491135-ce391730fb2c |
| dessert.jpg | photo-1565958011703-44f9829ba187 |
| bar.jpg | photo-1470337458703-46ad1756a187 |
| terrasse.jpg | photo-1559339352-11d035aa65de |
| facade.jpg | photo-1579027989536-b7b1f875659b |
| cuisine.jpg | photo-1551218808-94e220e084d2 |

## Mise en ligne
Site 100 % statique : GitHub Pages, Netlify ou Vercel, sans configuration.
