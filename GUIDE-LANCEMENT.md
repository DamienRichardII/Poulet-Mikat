# Poulet Mikat — Site (Frontend)

Site officiel multi-page en **HTML / CSS / JavaScript vanilla** (aucun framework).

## Lancer le site en local

Le plus simple : **double-cliquez sur `index.html`** — il s'ouvre dans le navigateur.

Pour un rendu plus fidèle (chemins propres), lancez un petit serveur local :

```bash
# Avec Python (déjà installé sur la plupart des machines)
cd "Poulet Mikat - Frontend"
python -m http.server 8000
# puis ouvrez http://localhost:8000
```

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Accueil : hero, valeurs, menus populaires, bloc mission |
| `menu.html` | Menu complet : formules, boissons, mikatés, accompagnements |
| `commande.html` | Commande : téléphone, WhatsApp, formulaire → WhatsApp |
| `histoire.html` | Histoire de la marque + projet solidaire Luzolo |
| `contact.html` | Coordonnées, formulaire, CTA WhatsApp |
| `css/style.css` | Toute la direction artistique + responsive |
| `js/main.js` | Menu burger, lien actif, animations, formulaires |
| `assets/` | Logo, favicon, images |

## Ajouter vos vraies photos

Des **zones d'image balisées** attendent vos photos. Déposez simplement le fichier
au bon nom dans `assets/` et il s'affichera automatiquement (le placeholder disparaît) :

- `assets/hero-poulet-mikat.png` — grand plat de la page d'accueil
- `assets/menu-poulet-gourmand.jpg` — carte « Poulet Gourmand »
- `assets/menu-gourmand.jpg` — carte « Gourmand »
- `assets/menu-festival-family.jpg` — carte « Festival Family »
- `assets/mission-luzolo.png` — bloc mission (accueil)
- `assets/histoire-luzolo.png` — page Histoire

Le logo, le favicon et l'image de partage utilisent déjà votre logo.

## Bon à savoir

- Numéro : **06 63 23 09 13** — WhatsApp : **https://wa.me/33663230913**
- Le formulaire de commande génère un message WhatsApp pré-rempli.
- Le formulaire de contact affiche une confirmation (l'envoi réel se branchera avec le backend).
