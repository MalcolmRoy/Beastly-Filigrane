# 🎨 Guide d'Utilisation - Application de Filigrane

## ✅ Problème résolu !

L'erreur "Expected integer" a été corrigée. Le serveur est maintenant opérationnel.

---

## 🚀 Comment utiliser l'application

### Méthode 1: Interface Web (Recommandé) ⭐

1. **Démarrez le serveur** (déjà fait):
   ```bash
   npm start
   ```

2. **Ouvrez l'interface web**:
   - Dans votre navigateur, ouvrez: `examples/web-example.html`
   - Ou double-cliquez sur le fichier

3. **Utilisez l'interface**:
   - 📸 **Onglet Images**: Pour ajouter des filigranes aux images
   - 🎬 **Onglet Vidéos**: Pour ajouter des filigranes aux vidéos

### Fonctionnalités disponibles

#### Pour les Images 📸

**1. Filigrane Texte:**
- Sélectionnez votre image
- Choisissez "Texte"
- Entrez votre texte (ex: "© Mon Filigrane")
- Choisissez la position
- Ajustez l'opacité
- Cliquez sur "Ajouter le Filigrane"

**2. Filigrane Image:**
- Sélectionnez votre image
- Choisissez "Image"
- Uploadez une image filigrane (logo, etc.)
- Choisissez la position et l'opacité
- Ajoutez le filigrane

**3. Filigrane Pattern:**
- Sélectionnez votre image
- Choisissez "Pattern"
- Entrez un texte qui sera répété
- Ajoutez le pattern

#### Pour les Vidéos 🎬

**1. Filigrane Texte:**
- Sélectionnez votre vidéo
- Choisissez "Texte"
- Entrez votre texte
- Choisissez la position
- ⏳ Attendez le traitement (peut prendre plusieurs minutes)

**2. Filigrane Image:**
- Sélectionnez votre vidéo
- Choisissez "Image"
- Uploadez une image filigrane
- Choisissez la position
- ⏳ Attendez le traitement

---

### Méthode 2: API REST (Pour développeurs)

#### Endpoints disponibles:

**Images:**
```
POST http://localhost:3000/api/image/text-watermark
POST http://localhost:3000/api/image/image-watermark
POST http://localhost:3000/api/image/pattern-watermark
```

**Vidéos:**
```
POST http://localhost:3000/api/video/text-watermark
POST http://localhost:3000/api/video/image-watermark
```

#### Exemple avec curl:

**Ajouter un filigrane texte à une image:**
```bash
curl -X POST http://localhost:3000/api/image/text-watermark \
  -F "image=@votre-image.jpg" \
  -F "text=© Mon Copyright" \
  -F "position=bottom-right" \
  -F "opacity=0.7"
```

**Télécharger le résultat:**
```bash
curl -O http://localhost:3000/api/download/[filename]
```

---

### Méthode 3: En ligne de commande

```bash
node examples/cli-example.js input.jpg watermark.png output.jpg
```

---

## 📋 Positions disponibles

- `top-left` - Haut gauche
- `top-right` - Haut droite
- `bottom-left` - Bas gauche
- `bottom-right` - Bas droite (par défaut)
- `center` - Centre

---

## ⚙️ Options de personnalisation

### Images
- **text**: Texte du filigrane
- **fontSize**: Taille de la police (par défaut: 24)
- **color**: Couleur du texte (hex: #FFFFFF ou rgb)
- **opacity**: Opacité entre 0 et 1 (par défaut: 0.7)
- **margin**: Marge en pixels (par défaut: 20)
- **scale**: Échelle pour les filigranes image (par défaut: 1)
- **density**: Densité pour les patterns (par défaut: 0.1)
- **rotation**: Rotation en degrés pour les patterns (par défaut: -45)

### Vidéos
- **text**: Texte du filigrane
- **fontSize**: Taille de la police (par défaut: 24)
- **color**: Couleur du texte (par défaut: white)
- **opacity**: Opacité entre 0 et 1 (par défaut: 0.7)
- **marginX**: Marge horizontale en pixels (par défaut: 20)
- **marginY**: Marge verticale en pixels (par défaut: 20)
- **scale**: Échelle du filigrane (par défaut: 0.15)

---

## 🧪 Test rapide

```bash
# Exécuter les tests
npm test

# Vérifier l'état du serveur
curl http://localhost:3000/health
```

---

## ❓ Résolution de problèmes

### "Cannot GET /"
✅ **Résolu** - Le serveur affiche maintenant la documentation à la racine.

### "Expected integer for left"
✅ **Résolu** - Les valeurs de position sont maintenant arrondies correctement.

### FFmpeg non trouvé
⚠️ **Important**: FFmpeg est requis pour les vidéos. Voir `INSTALL_FFMPEG.txt`

---

## 📁 Structure des fichiers

- `index.js` - Serveur Express principal
- `imageWatermark.js` - Module de traitement d'images
- `videoWatermark.js` - Module de traitement de vidéos
- `examples/web-example.html` - Interface web
- `uploads/` - Fichiers téléchargés temporaires
- `outputs/` - Fichiers traités

---

## 📞 Support

Pour plus d'informations:
- Voir `README.md` pour la documentation complète
- Voir `QUICKSTART.md` pour le démarrage rapide
- Voir `REFERENCE.md` pour la référence API

---

**Bon watermarking ! 🎨✨**


