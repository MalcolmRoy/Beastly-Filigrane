# 🚀 Guide de Démarrage Rapide

## Installation en 3 étapes

### 1. Installer les dépendances

```bash
npm install
```

### 2. Installer FFmpeg (optionnel pour les vidéos)

**Windows** (avec Chocolatey):
```bash
choco install ffmpeg
```

**macOS** (avec Homebrew):
```bash
brew install ffmpeg
```

**Linux** (Ubuntu/Debian):
```bash
sudo apt-get install ffmpeg
```

### 3. Démarrer le serveur

```bash
npm start
```

Le serveur sera accessible sur `http://localhost:3000`

## 🎯 Tests rapides

### Tester avec curl

**Filigrane texte sur image:**
```bash
curl -X POST http://localhost:3000/api/image/text-watermark \
  -F "image=@votre-image.jpg" \
  -F "text=© Mon Copyright" \
  -F "position=bottom-right"
```

### Tester avec l'interface web

1. Ouvrez `examples/web-example.html` dans votre navigateur
2. Uploadez votre image ou vidéo
3. Configurez les options de filigrane
4. Cliquez sur "Ajouter le Filigrane"

### Tester avec les exemples Node.js

```bash
# Test automatique des fonctionnalités d'image
npm test

# Test manuel avec vos fichiers
node examples/cli-example.js input.jpg logo.png output.jpg
```

## 📝 Exemples de code

### Ajouter un filigrane texte sur une image

```javascript
const imageWatermark = require('./imageWatermark');

const result = await imageWatermark.addTextWatermark(
  'input.jpg',
  'output.jpg',
  {
    text: '© Mon Copyright',
    position: 'bottom-right',
    fontSize: 32,
    color: '#FFFFFF',
    opacity: 0.8
  }
);
```

### Ajouter un filigrane image sur une vidéo

```javascript
const videoWatermark = require('./videoWatermark');

const result = await videoWatermark.addImageWatermark(
  'input.mp4',
  'output.mp4',
  'logo.png',
  {
    position: 'bottom-right',
    scale: 0.15,
    opacity: 0.7
  }
);
```

## 🎨 Positions disponibles

- `top-left` - Haut gauche
- `top-right` - Haut droite
- `bottom-left` - Bas gauche
- `bottom-right` - Bas droite
- `center` - Centre

## 🔧 Résolution de problèmes courants

### "FFmpeg not found"

**Solution:** Installez FFmpeg et vérifiez qu'il est dans votre PATH:

```bash
ffmpeg -version
```

Si la commande ne fonctionne pas, ajoutez FFmpeg à votre PATH.

### "Module not found"

**Solution:** Réinstallez les dépendances:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Images qui ne s'affichent pas

**Solution:** Assurez-vous que le dossier `outputs/` est créé:

```bash
mkdir -p outputs uploads
```

## 📚 Documentation complète

Consultez le [README.md](README.md) pour la documentation complète.

## 💡 Astuces

- Pour les gros fichiers, augmentez la limite de mémoire Node.js:
  ```bash
  node --max-old-space-size=4096 index.js
  ```

- Les fichiers temporaires dans `uploads/` sont automatiquement supprimés
- Les fichiers de sortie sont conservés dans `outputs/`

## 🎬 Prochaines étapes

1. ✅ Testez avec vos propres images
2. 📸 Essayez différents types de filigranes
3. 🎥 Traitez vos premières vidéos
4. 🔗 Intégrez l'API dans votre application

Bon watermarking ! 🚀


