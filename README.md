# StudyNet360 – Site vitrine

Site vitrine d'une seule page (HTML, CSS, JavaScript), sans framework ni dépendance.

## Structure

```
studynet360-vitrine/
├── index.html          # la page (sections : accueil, universités, écoles, fonctionnement, à propos, contact)
├── css/style.css       # styles et responsive
├── js/main.js          # navbar active, menu mobile, formulaire de devis
└── assets/img/         # logo (SVG), favicons, images
```

## Voir le site

Ouvrir `index.html` dans un navigateur, ou servir le dossier :

```bash
python -m http.server 8080
```

## Formulaire de devis

Le formulaire n'a pas de serveur : il prépare le message et l'ouvre
- dans **WhatsApp** (numéro défini dans `js/main.js`, variable `WHATSAPP_NUMBER`) ;
- ou dans l'application **e-mail** (variable `CONTACT_EMAIL`).

## Mise en ligne

Copier le dossier tel quel sur n'importe quel hébergement web (Nginx, Apache, Netlify, GitHub Pages…).
