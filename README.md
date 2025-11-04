# 🎨 Application de Filigrane Node.js

Application Node.js pour ajouter des filigranes personnalisés sur des images et des vidéos.

## 📋 Fonctionnalités

### Images
- ✅ **Filigrane texte** : Ajoutez du texte personnalisable sur vos images
- ✅ **Filigrane image** : Superposez une image comme filigrane
- ✅ **Filigrane pattern** : Répétez un motif sur toute l'image
- ✅ Positions multiples : top-left, top-right, bottom-left, bottom-right, center
- ✅ Personnalisation : couleur, taille, opacité, marge, rotation

### Vidéos
- ✅ **Filigrane image** : Ajoutez une image sur vos vidéos
- ✅ **Filigrane texte** : Ajoutez du texte sur vos vidéos
- ✅ **Filigranes multiples** : Plusieurs filigranes simultanés
- ✅ Support de formats : MP4, AVI, MKV, etc.

## 🚀 Installation

### 1. Prérequis
- Node.js (v14 ou supérieur)
- FFmpeg (pour les vidéos) - [Télécharger ici](https://ffmpeg.org/download.html)

### 2. Installation des dépendances

```bash
npm install
```

### 3. Démarrer le serveur

```bash
npm start
```

Le serveur démarrera sur `http://localhost:3000`

## 📖 Utilisation

### Via API REST

#### 1. Filigrane texte sur image

```bash
curl -X POST http://localhost:3000/api/image/text-watermark \
  -F "image=@/chemin/vers/image.jpg" \
  -F "text=© Mon Filigrane" \
  -F "position=bottom-right" \
  -F "fontSize=32" \
  -F "color=#FFFFFF" \
  -F "opacity=0.8" \
  -F "margin=30"
```

#### 2. Filigrane image sur image

```bash
curl -X POST http://localhost:3000/api/image/image-watermark \
  -F "image=@/chemin/vers/image.jpg" \
  -F "watermark=@/chemin/vers/logo.png" \
  -F "position=top-right" \
  -F "opacity=0.7" \
  -F "scale=0.3" \
  -F "margin=20"
```

#### 3. Filigrane pattern sur image

```bash
curl -X POST http://localhost:3000/api/image/pattern-watermark \
  -F "image=@/chemin/vers/image.jpg" \
  -F "text=CONFIDENTIEL" \
  -F "density=0.15" \
  -F "fontSize=48" \
  -F "color=#FF0000" \
  -F "opacity=0.25" \
  -F "rotation=-45"
```

#### 4. Filigrane image sur vidéo

```bash
curl -X POST http://localhost:3000/api/video/image-watermark \
  -F "video=@/chemin/vers/video.mp4" \
  -F "watermark=@/chemin/vers/logo.png" \
  -F "position=bottom-right" \
  -F "scale=0.15" \
  -F "opacity=0.7" \
  -F "marginX=20" \
  -F "marginY=20"
```

#### 5. Filigrane texte sur vidéo

```bash
curl -X POST http://localhost:3000/api/video/text-watermark \
  -F "video=@/chemin/vers/video.mp4" \
  -F "text=© Mon Filigrane" \
  -F "position=bottom-left" \
  -F "fontSize=24" \
  -F "color=white" \
  -F "opacity=0.7"
```

### Via JavaScript/Node.js

```javascript
const imageWatermark = require('./imageWatermark');
const videoWatermark = require('./videoWatermark');

// Exemple: Filigrane texte sur image
const result = await imageWatermark.addTextWatermark(
  'input.jpg',
  'output.jpg',
  {
    text: '© Mon Copyright',
    position: 'bottom-right',
    fontSize: 32,
    color: '#FFFFFF',
    opacity: 0.8,
    margin: 30
  }
);

console.log(result);
```

## 📡 Endpoints API

### Images

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/image/text-watermark` | Filigrane texte |
| POST | `/api/image/image-watermark` | Filigrane image |
| POST | `/api/image/pattern-watermark` | Filigrane pattern |

### Vidéos

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/video/image-watermark` | Filigrane image |
| POST | `/api/video/text-watermark` | Filigrane texte |

### Utilitaires

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/health` | État du serveur |
| GET | `/api/download/:filename` | Télécharger un fichier |

## ⚙️ Options de configuration

### Filigrane Image

| Option | Type | Défaut | Description |
|--------|------|--------|-------------|
| `position` | string | `bottom-right` | Position (top-left, top-right, bottom-left, bottom-right, center) |
| `opacity` | number | `0.7` | Opacité (0-1) |
| `margin` / `marginX` | number | `20` | Marge en pixels |
| `marginY` | number | `20` | Marge verticale |
| `scale` | number | `1` (image) / `0.15` (video) | Échelle |

### Filigrane Texte

| Option | Type | Défaut | Description |
|--------|------|--------|-------------|
| `text` | string | `© Watermark` | Texte du filigrane |
| `fontSize` | number | `24` | Taille de la police |
| `color` | string | `#FFFFFF` | Couleur (hex ou nom) |
| `opacity` | number | `0.7` | Opacité (0-1) |
| `rotation` | number | `0` | Rotation en degrés (images uniquement) |

## 🧪 Tests

Exécuter les tests:

```bash
npm test
```

## 📁 Structure du projet

```
mklhub/
├── index.js              # Serveur Express principal
├── imageWatermark.js     # Module de filigrane images
├── videoWatermark.js     # Module de filigrane vidéos
├── test.js              # Scripts de test
├── package.json         # Configuration npm
├── README.md           # Documentation
├── uploads/            # Fichiers uploadés (temporaires)
└── outputs/            # Fichiers générés
```

## 🛠️ Technologies utilisées

- **Express** : Framework web Node.js
- **Multer** : Gestion des uploads de fichiers
- **Sharp** : Traitement d'images haute performance
- **fluent-ffmpeg** : Interface Node.js pour FFmpeg
- **CORS** : Support cross-origin

## 📝 Notes importantes

1. **FFmpeg requis** : Les fonctionnalités vidéo nécessitent FFmpeg installé sur votre système
2. **Fichiers temporaires** : Les fichiers uploadés sont supprimés automatiquement après traitement
3. **Limite de taille** : 100MB par défaut pour les uploads
4. **Formats supportés** :
   - Images : JPG, PNG, WebP
   - Vidéos : MP4, AVI, MKV, MOV (via FFmpeg)

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📄 Licence

MIT

## 🎯 Exemples de cas d'usage

- Protection de droits d'auteur sur photos
- Ajout de logo d'entreprise sur vidéos
- Marquage de fichiers confidentiels
- Promotion de marque sur contenus média
- Watermarking automatisé en masse

## 🔧 Dépannage

### FFmpeg non trouvé

```bash
# Windows (avec Chocolatey)
choco install ffmpeg

# macOS (avec Homebrew)
brew install ffmpeg

# Linux (Ubuntu/Debian)
sudo apt-get install ffmpeg
```

### Erreurs de mémoire

Pour les grandes images/vidéos, augmentez la limite de mémoire Node.js:

```bash
node --max-old-space-size=4096 index.js
```

## 📞 Support

Pour toute question ou problème, ouvrez une issue sur le repository.


