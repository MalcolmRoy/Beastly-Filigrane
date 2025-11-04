/**
 * Script de test pour les fonctionnalités de filigrane
 * Usage: node test.js
 */

const imageWatermark = require('./imageWatermark');
const videoWatermark = require('./videoWatermark');
const path = require('path');
const fs = require('fs');

async function testImageWatermarks() {
  console.log('\n🧪 TEST DES FILIGRANES IMAGES\n');

  // Créer une image de test simple avec sharp
  const sharp = require('sharp');
  const testImagePath = path.join(__dirname, 'test-image.jpg');
  const testWatermarkPath = path.join(__dirname, 'test-watermark.png');

  try {
    // Créer une image de test
    await sharp({
      create: {
        width: 800,
        height: 600,
        channels: 3,
        background: { r: 100, g: 150, b: 200 }
      }
    })
      .jpeg()
      .toFile(testImagePath);

    console.log('✓ Image de test créée');

    // Créer un filigrane de test
    await sharp({
      create: {
        width: 200,
        height: 50,
        channels: 4,
        background: { r: 255, g: 255, b: 255, alpha: 0.5 }
      }
    })
      .png()
      .toFile(testWatermarkPath);

    console.log('✓ Filigrane de test créé');

    // Test 1: Filigrane texte
    console.log('\n📝 Test 1: Filigrane texte');
    const result1 = await imageWatermark.addTextWatermark(
      testImagePath,
      path.join(__dirname, 'outputs', 'test-text-watermark.jpg'),
      {
        text: '© Test Watermark',
        position: 'bottom-right',
        fontSize: 32,
        color: '#FFFFFF',
        opacity: 0.8,
        margin: 30
      }
    );
    console.log(result1.success ? '✓ Succès' : '✗ Échec:', result1.message);

    // Test 2: Filigrane image
    console.log('\n🖼️ Test 2: Filigrane image');
    const result2 = await imageWatermark.addImageWatermark(
      testImagePath,
      path.join(__dirname, 'outputs', 'test-image-watermark.jpg'),
      testWatermarkPath,
      {
        position: 'top-left',
        opacity: 0.6,
        margin: 20,
        scale: 0.5
      }
    );
    console.log(result2.success ? '✓ Succès' : '✗ Échec:', result2.message);

    // Test 3: Filigrane pattern
    console.log('\n🔄 Test 3: Filigrane pattern');
    const result3 = await imageWatermark.addPatternWatermark(
      testImagePath,
      path.join(__dirname, 'outputs', 'test-pattern-watermark.jpg'),
      {
        text: 'CONFIDENTIEL',
        density: 0.15,
        fontSize: 48,
        color: '#FF0000',
        opacity: 0.25,
        rotation: -45
      }
    );
    console.log(result3.success ? '✓ Succès' : '✗ Échec:', result3.message);

    console.log('\n✅ Tous les tests d\'images sont terminés!');
    console.log('📁 Consultez le dossier "outputs" pour voir les résultats\n');

  } catch (error) {
    console.error('❌ Erreur lors des tests:', error.message);
  }
}

async function testVideoWatermarks() {
  console.log('\n🎬 TEST DES FILIGRANES VIDÉO\n');
  
  console.log('⚠️  Les tests vidéo nécessitent FFmpeg installé sur votre système');
  console.log('⚠️  Téléchargez FFmpeg depuis: https://ffmpeg.org/download.html\n');

  // Vérifier si ffmpeg est disponible
  const ffmpeg = require('fluent-ffmpeg');
  
  ffmpeg.getAvailableEncoders((err, encoders) => {
    if (err) {
      console.log('❌ FFmpeg non trouvé. Installez FFmpeg pour tester les vidéos.\n');
      return;
    }
    
    console.log('✓ FFmpeg est installé');
    console.log('⚠️  Pour tester les vidéos, utilisez une vraie vidéo de test');
    console.log('   Format attendu: mp4, mkv, avi, etc.\n');
  });
}

// Fonction principale
async function main() {
  console.log('═══════════════════════════════════════════════════════════');
  console.log('           APPLICATION DE TEST DE FILIGRANES');
  console.log('═══════════════════════════════════════════════════════════');

  await testImageWatermarks();
  await testVideoWatermarks();

  console.log('═══════════════════════════════════════════════════════════');
  console.log('                    FIN DES TESTS');
  console.log('═══════════════════════════════════════════════════════════\n');
}

// Exécuter les tests
if (require.main === module) {
  main().catch(console.error);
}

module.exports = { testImageWatermarks, testVideoWatermarks };


