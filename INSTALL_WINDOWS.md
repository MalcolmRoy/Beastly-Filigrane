# 🪟 Installation sur Windows

## Prérequis

1. **Node.js** (v14 ou supérieur)
2. **FFmpeg** (pour le traitement vidéo)

## Installation pas à pas

### Étape 1: Installer Node.js

1. Téléchargez Node.js depuis: https://nodejs.org/
2. Exécutez l'installateur et suivez les instructions
3. Vérifiez l'installation:
   ```powershell
   node --version
   npm --version
   ```

### Étape 2: Installer FFmpeg

**Option A: Avec Chocolatey (recommandé)**

1. Installez Chocolatey depuis: https://chocolatey.org/install
2. Ouvrez PowerShell en tant qu'administrateur
3. Exécutez:
   ```powershell
   choco install ffmpeg
   ```

**Option B: Installation manuelle**

1. Téléchargez FFmpeg depuis: https://www.gyan.dev/ffmpeg/builds/
2. Choisissez "ffmpeg-release-essentials.zip"
3. Extrayez l'archive dans `C:\ffmpeg`
4. Ajoutez `C:\ffmpeg\bin` à votre PATH:
   - Ouvrez "Variables d'environnement"
   - Ajoutez `C:\ffmpeg\bin` à la variable PATH
5. Vérifiez l'installation:
   ```powershell
   ffmpeg -version
   ```

### Étape 3: Installer le projet

1. Ouvrez PowerShell dans le dossier du projet
2. Installez les dépendances:
   ```powershell
   npm install
   ```

3. Exécutez le script de configuration:
   ```powershell
   node setup.js
   ```

### Étape 4: Démarrer le serveur

```powershell
npm start
```

Le serveur démarrera sur `http://localhost:3000`

## ⚠️ Résolution de problèmes

### Erreur "FFmpeg not found"

Si FFmpeg n'est pas détecté après installation:

1. Fermez et rouvrez PowerShell
2. Vérifiez que `ffmpeg.exe` est dans votre PATH:
   ```powershell
   where.exe ffmpeg
   ```
3. Si rien n'apparaît, ajoutez manuellement FFmpeg au PATH

### Erreur "Module not found"

```powershell
# Supprimez node_modules et réinstallez
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

### Erreur de permissions PowerShell

Si vous rencontrez des erreurs d'exécution de scripts:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Port déjà utilisé

Si le port 3000 est déjà utilisé:

```powershell
# Changez le port dans index.js ou définissez une variable d'environnement
$env:PORT=3001
npm start
```

## 🧪 Test rapide

```powershell
# Tester les fonctionnalités d'image
npm test

# Vérifier que le serveur répond
curl http://localhost:3000/health
```

## 📝 Notes pour Windows

- Les chemins de fichiers utilisent des backslashes (`\`) au lieu de slashes (`/`)
- Les noms de fichiers sont insensibles à la casse
- Utilisez PowerShell ou CMD pour exécuter les commandes

## 🎯 Démarrage rapide

Une fois tout installé:

```powershell
# 1. Configuration
node setup.js

# 2. Démarrer le serveur
npm start

# 3. Tester
npm test

# 4. Ouvrir l'interface web
start examples/web-example.html
```

## 📞 Support

En cas de problème, vérifiez:
1. Node.js est à jour
2. FFmpeg est dans le PATH
3. Tous les ports nécessaires sont libres
4. Aucun pare-feu ne bloque Node.js

Bon watermarking ! 🚀

