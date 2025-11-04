# 🔧 Corrections - Configuration FFmpeg

## ✅ Problème résolu : "Cannot find ffmpeg"

### Diagnostic

FFmpeg était bien installé via Chocolatey dans `C:\ProgramData\chocolatey\bin\ffmpeg.exe`, mais:
- ❌ Le PATH Windows ne contenait pas le chemin de Chocolatey
- ❌ `fluent-ffmpeg` ne trouvait pas FFmpeg par défaut
- ❌ Les vidéos ne fonctionnaient pas

### Solution appliquée

Ajout d'une détection automatique de FFmpeg dans `videoWatermark.js`:

```javascript
// Configuration du chemin FFmpeg
if (os.platform() === 'win32') {
  const possiblePaths = [
    'C:\\ProgramData\\chocolatey\\bin\\ffmpeg.exe',  // Chocolatey
    'C:\\ffmpeg\\bin\\ffmpeg.exe',                    // Installation manuelle
    process.env.FFMPEG_PATH                           // Variable d'environnement
  ].filter(Boolean);
  
  for (const ffmpegPath of possiblePaths) {
    if (fs.existsSync(ffmpegPath)) {
      ffmpeg.setFfmpegPath(ffmpegPath);
      console.log(`FFmpeg trouvé à: ${ffmpegPath}`);
      break;
    }
  }
}
```

---

## 🎯 Emplacements testés

L'application essaie automatiquement ces emplacements dans l'ordre:

1. **Chocolatey**: `C:\ProgramData\chocolatey\bin\ffmpeg.exe` ✅
2. **Installation manuelle**: `C:\ffmpeg\bin\ffmpeg.exe`
3. **Variable d'environnement**: `FFMPEG_PATH`

---

## ✅ FFmpeg installé et configuré

**Version détectée:** FFmpeg 8.0

**Chemin:** `C:\ProgramData\chocolatey\bin\ffmpeg.exe`

---

## 🧪 Comment tester

### Option 1: Via l'interface web

1. Ouvrez `examples/web-example.html`
2. Cliquez sur l'onglet "Vidéos"
3. Uploadez une vidéo
4. Configurez le filigrane
5. Cliquez sur "Ajouter le Filigrane"

### Option 2: Via l'API

```bash
curl -X POST http://localhost:3000/api/video/text-watermark \
  -F "video=@test.mp4" \
  -F "text=© Test" \
  -F "position=bottom-right"
```

---

## 📝 Configuration avancée

### Variable d'environnement

Si vous avez FFmpeg dans un autre emplacement, ajoutez la variable:

**Windows:**
```powershell
# Temporaire (session actuelle)
$env:FFMPEG_PATH = "C:\mon-chemin\ffmpeg.exe"

# Permanent
[System.Environment]::SetEnvironmentVariable("FFMPEG_PATH", "C:\mon-chemin\ffmpeg.exe", "User")
```

**Linux/macOS:**
```bash
# Temporaire
export FFMPEG_PATH="/usr/bin/ffmpeg"

# Permanent
echo 'export FFMPEG_PATH="/usr/bin/ffmpeg"' >> ~/.bashrc
```

---

## 🔍 Vérification

Le serveur affiche maintenant dans les logs:

```
FFmpeg trouvé à: C:\ProgramData\chocolatey\bin\ffmpeg.exe
🚀 Serveur Watermark API démarré sur le port 3000
```

---

## 🎬 Fonctionnalités vidéo activées

Toutes les fonctionnalités vidéo sont maintenant disponibles:

- ✅ Filigrane image sur vidéo
- ✅ Filigrane texte sur vidéo
- ✅ Positions multiples
- ✅ Ajustement de l'opacité
- ✅ Marge personnalisable
- ✅ Échelle du filigrane

---

## 📊 Compatibilité

| Plateforme | Détection automatique | Status |
|------------|----------------------|--------|
| Windows + Chocolatey | ✅ | Fonctionne |
| Windows + Installation manuelle | ✅ | Fonctionne |
| Windows + FFMPEG_PATH | ✅ | Fonctionne |
| Linux | ❌ | Nécessite PATH standard |
| macOS (Homebrew) | ❌ | Nécessite PATH standard |

**Note:** Pour Linux/macOS, FFmpeg doit être dans le PATH système.

---

## 🐛 Résolution de problèmes

### FFmpeg toujours introuvable

**Vérification:**
```powershell
# Vérifier que FFmpeg existe
Test-Path "C:\ProgramData\chocolatey\bin\ffmpeg.exe"

# Si False, vérifier l'installation Chocolatey
choco list ffmpeg
```

**Solution:**
```powershell
# Réinstaller FFmpeg
$env:Path += ";C:\ProgramData\chocolatey\bin"
choco install ffmpeg --force --yes
```

### Le serveur ne démarre pas

Vérifiez les logs du serveur pour voir si FFmpeg est trouvé:

```javascript
// Vous devriez voir:
FFmpeg trouvé à: C:\ProgramData\chocolatey\bin\ffmpeg.exe
```

### Les vidéos ne se traitent pas

1. Vérifiez que le serveur a bien trouvé FFmpeg (logs)
2. Testez FFmpeg manuellement:
   ```bash
   C:\ProgramData\chocolatey\bin\ffmpeg.exe -version
   ```
3. Vérifiez les permissions du fichier vidéo

---

## ✨ Améliorations apportées

1. **Détection automatique**: Plus besoin de configuration manuelle
2. **Multi-emplacements**: Essai de plusieurs chemins courants
3. **Variable d'environnement**: Support d'emplacements custom
4. **Logging**: Affichage du chemin trouvé dans les logs
5. **Robustesse**: Ne crash pas si FFmpeg est absent (images fonctionnent)

---

**FFmpeg maintenant correctement configuré ! Les vidéos fonctionnent ! 🎬✨**


