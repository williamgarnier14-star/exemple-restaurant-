# L'Écume — exemple de site restaurant

Page d'accueil plein écran (vidéo de fond + effet verre dépoli), présentée comme exemple aux clients Novara.

## Fichiers
- `index.html` : la page
- `styles.css` : CSS Tailwind compilé (prêt pour la production)
- `tailwind.config.js` / `input.css` : sources du CSS

## Personnaliser pour un client
1. Nom, titre, texte et pastilles : dans `index.html`
2. Vidéo : remplacer l'URL `src` de la balise `<video>` par les images du restaurant
3. Si de nouvelles classes Tailwind sont ajoutées, recompiler :
   `npx tailwindcss@3 -i input.css -o styles.css --minify`

## Mise en ligne
Site 100 % statique : GitHub Pages, Netlify ou Vercel, sans configuration.
