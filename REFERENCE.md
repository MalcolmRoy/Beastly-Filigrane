# 📚 Guide de Référence Rapide

## Commandes essentielles

```bash
# Installation
npm install                    # Installer les dépendances
node setup.js                  # Configuration automatique

# Démarrage
npm start                      # Démarrer le serveur (port 3000)
npm run dev                    # Mode développement avec nodemon

# Tests
npm test                       # Tester les fonctionnalités

# Exemples
node examples/cli-example.js   # Utilisation en ligne de commande
```

## Endpoints API

### Images

#### Filigrane texte
```http
POST /api/image/text-watermark
Content-Type: multipart/form-data

image: [fichier]
text: "© Watermark"
position: "bottom-right"
fontSize: 24
color: "#FFFFFF"
opacity: 0.7
margin: 20
```

#### Filigrane image
```http
POST /api/image/image-watermark
Content-Type: multipart/form-data

image: [fichier]
watermark: [fichier]
position: "bottom-right"
opacity: 0.7
scale: 1
margin: 20
```

#### Filigrane pattern
```http
POST /api/image/pattern-watermark
Content-Type: multipart/form-data

image: [fichier]
text: "CONFIDENTIEL"
density: 0.1
fontSize: 24
color: "#FFFFFF"
opacity: 0.3
rotation: -45
```

### Vidéos

#### Filigrane image
```http
POST /api/video/image-watermark
Content-Type: multipart/form-data

video: [fichier]
watermark: [fichier]
position: "bottom-right"
scale: 0.15
opacity: 0.7
marginX: 20
marginY: 20
```

#### Filigrane texte
```http
POST /api/video/text-watermark
Content-Type: multipart/form-data

video: [fichier]
text: "© Watermark"
position: "bottom-right"
fontSize: 24
color: "white"
opacity: 0.7
marginX: 20
marginY: 20
```

### Utilitaires

```http
GET /health                    # État du serveur
GET /api/download/:filename    # Télécharger un fichier
```

## Positions disponibles

| Valeur | Description |
|--------|-------------|
| `top-left` | Haut gauche |
| `top-right` | Haut droite |
| `bottom-left` | Bas gauche |
| `bottom-right` | Bas droite |
| `center` | Centre |

## Utilisation programmatique

### Images

```javascript
const imageWatermark = require('./imageWatermark');

// Filigrane texte
await imageWatermark.addTextWatermark(input, output, {
  text: '© Copyright',
  position: 'bottom-right',
  fontSize: 32,
  color: '#FFFFFF',
  opacity: 0.8,
  margin: 30
});

// Filigrane image
await imageWatermark.addImageWatermark(input, output, watermark, {
  position: 'top-right',
  opacity: 0.7,
  scale: 0.3,
  margin: 20
});

// Filigrane pattern
await imageWatermark.addPatternWatermark(input, output, {
  text: 'CONFIDENTIEL',
  fontSize: 48,
  color: '#FF0000',
  opacity: 0.25,
  rotation: -45
});
```

### Vidéos

```javascript
const videoWatermark = require('./videoWatermark');

// Filigrane image
await videoWatermark.addImageWatermark(input, output, watermark, {
  position: 'bottom-right',
  scale: 0.15,
  opacity: 0.7,
  marginX: 20,
  marginY: 20
});

// Filigrane texte
await videoWatermark.addTextWatermark(input, output, {
  text: '© Copyright',
  position: 'bottom-left',
  fontSize: 24,
  color: 'white',
  opacity: 0.7
});
```

## Exemples curl

### Filigrane texte sur image
```bash
curl -X POST http://localhost:3000/api/image/text-watermark \
  -F "image=@photo.jpg" \
  -F "text=© Mon Copyright" \
  -F "position=bottom-right" \
  -F "fontSize=32" \
  -F "opacity=0.8"
```

### Filigrane image sur vidéo
```bash
curl -X POST http://localhost:3000/api/video/image-watermark \
  -F "video=@video.mp4" \
  -F "watermark=@logo.png" \
  -F "position=bottom-right" \
  -F "scale=0.15"
```

## Format de réponse

### Succès
```json
{
  "success": true,
  "message": "Filigrane ajouté avec succès",
  "outputPath": "/path/to/output.jpg"
}
```

### Erreur
```json
{
  "success": false,
  "message": "Description de l'erreur"
}
```

## Variables d'environnement

```bash
PORT=3000                    # Port du serveur (défaut: 3000)
MAX_FILE_SIZE=104857600      # Taille max upload (défaut: 100MB)
```

## Types de fichiers supportés

### Images
- JPEG (`.jpg`, `.jpeg`)
- PNG (`.png`)
- WebP (`.webp`)

### Vidéos
- MP4 (`.mp4`)
- AVI (`.avi`)
- MKV (`.mkv`)
- MOV (`.mov`)

*Sous réserve des formats supportés par FFmpeg*

## Structure des dossiers

```
mklhub/
├── index.js                 # Serveur Express
├── imageWatermark.js        # Module images
├── videoWatermark.js        # Module vidéos
├── test.js                  # Tests
├── setup.js                 # Configuration
├── uploads/                 # Fichiers temporaires
├── outputs/                 # Fichiers générés
└── examples/                # Exemples d'utilisation
```

## Codes d'erreur courants

| Code | Description | Solution |
|------|-------------|----------|
| 400 | Fichier manquant | Vérifiez que tous les fichiers requis sont fournis |
| 500 | Erreur traitement | Vérifiez les logs du serveur |
| FFmpeg non trouvé | FFmpeg manquant | Installez FFmpeg |
| Sharp error | Erreur Sharp | `npm rebuild sharp` |

## Liens utiles

- 📖 [Documentation complète](README.md)
- 🚀 [Guide de démarrage](QUICKSTART.md)
- 🪟 [Installation Windows](INSTALL_WINDOWS.md)
- 🧪 [Exemples](examples/)

## Support

- GitHub Issues: [Votre repo]
- Email: support@example.com


