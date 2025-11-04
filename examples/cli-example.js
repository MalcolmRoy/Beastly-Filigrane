/**
 * Exemple d'utilisation en ligne de commande
 * Usage: node examples/cli-example.js image.jpg watermark.png
 */

const imageWatermark = require('../imageWatermark');
const videoWatermark = require('../videoWatermark');
const path = require('path');

async function processImageWithWatermark(inputPath, watermarkPath, outputPath) {
  console.log('🖼️  Traitement de l\'image...');
  
  const result = await imageWatermark.addImageWatermark(
    inputPath,
    outputPath,
    watermarkPath,
    {
      position: 'bottom-right',
      opacity: 0.7,
      margin: 20,
      scale: 0.3
    }
  );

  if (result.success) {
    console.log('✅ Image traitée avec succès:', result.outputPath);
  } else {
    console.error('❌ Erreur:', result.message);
  }
}

async function processVideoWithWatermark(inputPath, watermarkPath, outputPath) {
  console.log('🎬 Traitement de la vidéo...');
  console.log('⏳ Cela peut prendre quelques minutes...');
  
  const result = await videoWatermark.addImageWatermark(
    inputPath,
    outputPath,
    watermarkPath,
    {
      position: 'bottom-right',
      scale: 0.15,
      opacity: 0.7,
      marginX: 20,
      marginY: 20
    }
  );

  if (result.success) {
    console.log('✅ Vidéo traitée avec succès:', result.outputPath);
  } else {
    console.error('❌ Erreur:', result.message);
  }
}

// Script principal
if (require.main === module) {
  const args = process.argv.slice(2);
  
  if (args.length < 3) {
    console.log('Usage: node cli-example.js <input> <watermark> <output>');
    process.exit(1);
  }

  const [inputPath, watermarkPath, outputPath] = args;
  const ext = path.extname(outputPath).toLowerCase();

  if (['.mp4', '.avi', '.mkv', '.mov'].includes(ext)) {
    processVideoWithWatermark(inputPath, watermarkPath, outputPath);
  } else if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
    processImageWithWatermark(inputPath, watermarkPath, outputPath);
  } else {
    console.error('❌ Format non supporté. Utilisez une image (.jpg, .png) ou vidéo (.mp4, .avi)');
  }
}

module.exports = { processImageWithWatermark, processVideoWithWatermark };


