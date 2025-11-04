const sharp = require('sharp');
const fs = require('fs');

class ImageWatermark {
  /**
   * Ajoute un filigrane texte sur une image
   * @param {string} inputPath - Chemin de l'image source
   * @param {string} outputPath - Chemin de l'image de sortie
   * @param {Object} options - Options du filigrane
   * @param {string} options.text - Texte du filigrane
   * @param {string} options.position - Position (top-left, top-right, bottom-left, bottom-right, center)
   * @param {number} options.fontSize - Taille de la police
   * @param {string} options.color - Couleur du texte (hex ou rgb)
   * @param {number} options.opacity - Opacité (0-1)
   * @param {number} options.margin - Marge en pixels
   */
  async addTextWatermark(inputPath, outputPath, options = {}) {
    try {
      const {
        text = '© Watermark',
        position = 'bottom-right',
        fontSize = 24,
        color = '#FFFFFF',
        opacity = 0.7,
        margin = 20
      } = options;

      // Récupérer les dimensions de l'image source
      const metadata = await sharp(inputPath).metadata();
      const { width, height } = metadata;

      // Calculer la taille du filigrane
      const watermarkSize = this.calculateTextSize(text, fontSize);
      
      // S'assurer que le filigrane ne dépasse pas l'image
      const maxWatermarkWidth = Math.min(watermarkSize.width, width - margin * 2);
      const maxWatermarkHeight = Math.min(watermarkSize.height, height - margin * 2);
      
      // Créer le SVG pour le filigrane texte avec dimensions dynamiques
      const svgText = this.createTextSVG(text, fontSize, color, opacity, 0, maxWatermarkWidth, maxWatermarkHeight);
      
      // Calculer la position du filigrane
      const actualWatermarkSize = { width: maxWatermarkWidth, height: maxWatermarkHeight };
      const { x, y } = this.calculatePosition(width, height, actualWatermarkSize, position, margin);

      // S'assurer que le composite ne dépasse pas de l'image
      const finalX = Math.max(0, Math.min(x, width - maxWatermarkWidth));
      const finalY = Math.max(0, Math.min(y, height - maxWatermarkHeight));

      // Appliquer le filigrane
      await sharp(inputPath)
        .composite([{
          input: Buffer.from(svgText),
          top: finalY,
          left: finalX
        }])
        .toFile(outputPath);

      return { success: true, message: 'Filigrane texte ajouté avec succès', outputPath };
    } catch (error) {
      return { success: false, message: `Erreur lors de l'ajout du filigrane texte: ${error.message}` };
    }
  }

  /**
   * Ajoute un filigrane image sur une image
   * @param {string} inputPath - Chemin de l'image source
   * @param {string} outputPath - Chemin de l'image de sortie
   * @param {string} watermarkPath - Chemin de l'image filigrane
   * @param {Object} options - Options du filigrane
   */
  async addImageWatermark(inputPath, outputPath, watermarkPath, options = {}) {
    try {
      const {
        position = 'bottom-right',
        opacity = 0.7,
        margin = 20,
        scale = 1
      } = options;

      if (!fs.existsSync(watermarkPath)) {
        return { success: false, message: 'Le fichier filigrane n\'existe pas' };
      }

      // Récupérer les dimensions de l'image source
      const metadata = await sharp(inputPath).metadata();
      const { width, height } = metadata;

      // Récupérer les dimensions du filigrane
      const watermarkMetadata = await sharp(watermarkPath).metadata();
      const watermarkWidth = Math.floor(watermarkMetadata.width * scale);
      const watermarkHeight = Math.floor(watermarkMetadata.height * scale);

      // Réduire l'opacité du filigrane
      const watermarkBuffer = await sharp(watermarkPath)
        .resize(watermarkWidth, watermarkHeight)
        .composite([{
          input: { create: { width: watermarkWidth, height: watermarkHeight, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } },
          blend: 'dest-in'
        }])
        .png()
        .toBuffer();

      // Calculer la position
      const { x, y } = this.calculatePosition(
        width, 
        height, 
        { width: watermarkWidth, height: watermarkHeight }, 
        position, 
        margin
      );

      // Appliquer le filigrane
      await sharp(inputPath)
        .composite([{
          input: watermarkBuffer,
          top: y,
          left: x,
          blend: 'over'
        }])
        .toFile(outputPath);

      return { success: true, message: 'Filigrane image ajouté avec succès', outputPath };
    } catch (error) {
      return { success: false, message: `Erreur lors de l'ajout du filigrane image: ${error.message}` };
    }
  }

  /**
   * Ajoute un filigrane répété (pattern) sur une image
   */
  async addPatternWatermark(inputPath, outputPath, options = {}) {
    try {
      const {
        text = '© Watermark',
        density = 0.1,
        fontSize = 24,
        color = '#FFFFFF',
        opacity = 0.3,
        rotation = -45
      } = options;

      const metadata = await sharp(inputPath).metadata();
      const { width, height } = metadata;

      // Créer un filigrane pour le pattern
      const textWidth = Math.round(width * 0.5);
      const textHeight = Math.round(width * 0.3);
      
      const watermarkBuffer = Buffer.from(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${textWidth}" height="${textHeight}">
          <g transform="rotate(${rotation} ${textWidth/2} ${textHeight/2})">
            <text
              x="50%"
              y="50%"
              font-family="Arial, sans-serif"
              font-size="${fontSize}"
              fill="${color}"
              opacity="${opacity}"
              text-anchor="middle"
              dominant-baseline="middle"
              font-weight="bold"
            >${text}</text>
          </g>
        </svg>`
      );

      // Calculer le nombre de répétitions
      const spacing = textWidth * 0.6;
      const repeatX = Math.ceil(width / spacing);
      const repeatY = Math.ceil(height / spacing);

      const composites = [];
      for (let i = 0; i < repeatX; i++) {
        for (let j = 0; j < repeatY; j++) {
          composites.push({
            input: watermarkBuffer,
            top: Math.round(j * spacing),
            left: Math.round(i * spacing)
          });
        }
      }

      await sharp(inputPath)
        .composite(composites)
        .toFile(outputPath);

      return { success: true, message: 'Filigrane pattern ajouté avec succès', outputPath };
    } catch (error) {
      return { success: false, message: `Erreur lors de l'ajout du filigrane pattern: ${error.message}` };
    }
  }

  // Méthodes utilitaires
  createTextSVG(text, fontSize, color, opacity, rotation = 0, svgWidth = null, svgHeight = null) {
    const fontFamily = 'Arial, sans-serif';
    // Calculer les dimensions si non fournies
    const width = svgWidth || 500;
    const height = svgHeight || 100;
    const centerX = width / 2;
    const centerY = height / 2;
    
    return `
      <svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(width)}" height="${Math.ceil(height)}">
        <g transform="rotate(${rotation} ${centerX} ${centerY})">
          <text
            x="50%"
            y="50%"
            font-family="${fontFamily}"
            font-size="${fontSize}"
            fill="${color}"
            opacity="${opacity}"
            text-anchor="middle"
            dominant-baseline="middle"
            font-weight="bold"
          >${text}</text>
        </g>
      </svg>`;
  }

  calculateTextSize(text, fontSize) {
    // Estimation approximative de la taille du texte
    const charWidth = fontSize * 0.6;
    const width = text.length * charWidth;
    const height = fontSize * 1.2;
    return { width, height };
  }

  calculatePosition(imageWidth, imageHeight, watermarkSize, position, margin) {
    let x, y;

    switch (position) {
      case 'top-left':
        x = margin;
        y = margin;
        break;
      case 'top-right':
        x = imageWidth - watermarkSize.width - margin;
        y = margin;
        break;
      case 'bottom-left':
        x = margin;
        y = imageHeight - watermarkSize.height - margin;
        break;
      case 'bottom-right':
        x = imageWidth - watermarkSize.width - margin;
        y = imageHeight - watermarkSize.height - margin;
        break;
      case 'center':
        x = (imageWidth - watermarkSize.width) / 2;
        y = (imageHeight - watermarkSize.height) / 2;
        break;
      default:
        x = margin;
        y = margin;
    }

    return { x: Math.max(0, Math.round(x)), y: Math.max(0, Math.round(y)) };
  }
}

module.exports = new ImageWatermark();

