/**
 * Script de configuration automatique pour l'application de filigrane
 * Usage: node setup.js
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('═══════════════════════════════════════════════════════════');
console.log('        CONFIGURATION DE L\'APPLICATION DE FILIGRANE');
console.log('═══════════════════════════════════════════════════════════\n');

// Vérifier Node.js
console.log('📦 Vérification de Node.js...');
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf-8' }).trim();
  console.log(`✓ Node.js ${nodeVersion} détecté\n`);
} catch (error) {
  console.error('❌ Node.js n\'est pas installé. Veuillez l\'installer depuis https://nodejs.org/\n');
  process.exit(1);
}

// Créer les dossiers nécessaires
console.log('📁 Création des dossiers...');
const dirs = ['uploads', 'outputs', 'examples'];

dirs.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`✓ Dossier '${dir}' créé`);
  } else {
    console.log(`✓ Dossier '${dir}' existe déjà`);
  }
});
console.log('');

// Vérifier les dépendances
console.log('🔍 Vérification des dépendances npm...');
const packageJson = require('./package.json');
const requiredDeps = Object.keys(packageJson.dependencies);

let allInstalled = true;
requiredDeps.forEach(dep => {
  try {
    require.resolve(dep);
    console.log(`✓ ${dep} installé`);
  } catch (error) {
    console.log(`✗ ${dep} manquant`);
    allInstalled = false;
  }
});

if (!allInstalled) {
  console.log('\n⚠️  Certaines dépendances sont manquantes.');
  console.log('   Exécutez: npm install\n');
} else {
  console.log('\n✓ Toutes les dépendances sont installées\n');
}

// Vérifier Sharp
console.log('🖼️  Vérification de Sharp...');
try {
  const sharp = require('sharp');
  console.log(`✓ Sharp ${require('sharp/package.json').version} est opérationnel\n`);
} catch (error) {
  console.error('❌ Erreur avec Sharp:', error.message);
  console.log('   Essayez: npm rebuild sharp\n');
}

// Vérifier FFmpeg
console.log('🎬 Vérification de FFmpeg...');
try {
  const ffmpegVersion = execSync('ffmpeg -version', { encoding: 'utf-8' });
  const versionLine = ffmpegVersion.split('\n')[0];
  console.log(`✓ FFmpeg détecté: ${versionLine}\n`);
} catch (error) {
  console.log('⚠️  FFmpeg non trouvé sur votre système.');
  console.log('   Les fonctionnalités vidéo ne seront pas disponibles.');
  console.log('   Pour installer FFmpeg:');
  console.log('   - Windows: choco install ffmpeg');
  console.log('   - macOS: brew install ffmpeg');
  console.log('   - Linux: sudo apt-get install ffmpeg\n');
}

// Créer un fichier de test
console.log('🧪 Création d\'un fichier de test...');
try {
  if (!fs.existsSync('test-config.json')) {
    const testConfig = {
      watermark: {
        text: '© Watermark Test',
        position: 'bottom-right',
        fontSize: 32,
        color: '#FFFFFF',
        opacity: 0.7
      }
    };
    fs.writeFileSync('test-config.json', JSON.stringify(testConfig, null, 2));
    console.log('✓ Fichier de configuration de test créé\n');
  } else {
    console.log('✓ Fichier de configuration existe déjà\n');
  }
} catch (error) {
  console.log('⚠️  Impossible de créer le fichier de test:', error.message, '\n');
}

// Résumé
console.log('═══════════════════════════════════════════════════════════');
console.log('                   CONFIGURATION TERMINÉE');
console.log('═══════════════════════════════════════════════════════════\n');

console.log('📖 PROCHAINES ÉTAPES:\n');
console.log('1. Si des dépendances manquaient, exécutez:');
console.log('   npm install\n');
console.log('2. Démarrer le serveur:');
console.log('   npm start\n');
console.log('3. Tester l\'application:');
console.log('   npm test\n');
console.log('4. Ou utiliser l\'interface web:');
console.log('   Ouvrez examples/web-example.html dans votre navigateur\n');
console.log('═══════════════════════════════════════════════════════════\n');

console.log('📚 Documentation:');
console.log('   - Guide rapide: QUICKSTART.md');
console.log('   - Documentation complète: README.md');
console.log('\n');


