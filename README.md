# Site de développeur de Cheick N'Diaye

https://cheickmedia.com : page unique, statique, sans framework ni bibliothèque. Servie par Cloudflare Workers (assets statiques).

- `public/index.html` : contenu. `public/css/site.css` : styles. `public/js/site.js` : animations et liste des produits.
- **Badge** : cordon simulé en intégration de Verlet (12 segments), badge en pendule, à attraper à la souris ou au doigt.
- **Portrait** : une seconde image, faite de code, apparaît sous le curseur avec des éclairs dessinés sur un canvas.
- Les animations s'arrêtent hors de l'écran et respectent `prefers-reduced-motion`.
- Les chiffres (commits, tests) viennent de l'historique Git et des suites de tests, au 26 décembre 2026.
- `outils/pages.py` : écrit les pages de service, `llms.txt`, `robots.txt` et le sitemap. Lancer après toute modification des textes de service.
- Après une modification du CSS ou du JS, changer le numéro `?v=` dans `index.html`.
- Déploiement : `npx wrangler deploy`.
