const ffmpeg = require('fluent-ffmpeg');
const path = require('path');
const fs = require('fs');
const os = require('os');

// Configuration du chemin FFmpeg
if (os.platform() === 'win32') {
  // Windows: essayer plusieurs emplacements courants
  const possiblePaths = [
    'C:\\ProgramData\\chocolatey\\bin\\ffmpeg.exe',
    'C:\\ffmpeg\\bin\\ffmpeg.exe',
    process.env.FFMPEG_PATH
  ].filter(Boolean);
  
  for (const ffmpegPath of possiblePaths) {
    if (fs.existsSync(ffmpegPath)) {
      ffmpeg.setFfmpegPath(ffmpegPath);
      console.log(`FFmpeg trouvé à: ${ffmpegPath}`);
      break;
    }
  }
}

class VideoWatermark {
  /**
   * Ajoute un filigrane image sur une vidéo
   * @param {string} inputPath - Chemin de la vidéo source
   * @param {string} outputPath - Chemin de la vidéo de sortie
   * @param {string} watermarkPath - Chemin de l'image filigrane
   * @param {Object} options - Options du filigrane
   */
  async addImageWatermark(inputPath, outputPath, watermarkPath, options = {}) {
    return new Promise((resolve, reject) => {
      const {
        position = 'bottom-right',
        scale = 0.15,
        opacity = 0.7,
        marginX = 20,
        marginY = 20
      } = options;

      if (!fs.existsSync(watermarkPath)) {
        return resolve({ success: false, message: 'Le fichier filigrane n\'existe pas' });
      }

      // Calculer la position du filigrane
      const filterComplex = this.buildVideoFilter(
        watermarkPath,
        position,
        scale,
        opacity,
        marginX,
        marginY
      );

      const command = ffmpeg(inputPath)
        .input(watermarkPath)
        .complexFilter(filterComplex)
        .outputOptions([
          '-map 0:v',
          '-map 0:a?',
          '-c:v libx264',
          '-preset medium',
          '-crf 23',
          '-c:a copy'
        ])
        .on('start', (commandLine) => {
          console.log('Commande FFmpeg:', commandLine);
        })
        .on('progress', (progress) => {
          console.log('Progression:', Math.round(progress.percent) + '%');
        })
        .on('end', () => {
          resolve({ success: true, message: 'Filigrane vidéo ajouté avec succès', outputPath });
        })
        .on('error', (err) => {
          resolve({ success: false, message: `Erreur FFmpeg: ${err.message}` });
        })
        .save(outputPath);
    });
  }

  /**
   * Ajoute un filigrane texte sur une vidéo
   * @param {string} inputPath - Chemin de la vidéo source
   * @param {string} outputPath - Chemin de la vidéo de sortie
   * @param {Object} options - Options du filigrane
   */
  async addTextWatermark(inputPath, outputPath, options = {}) {
    return new Promise((resolve, reject) => {
      const {
        text = '© Watermark',
        position = 'bottom-right',
        fontSize = 24,
        color = 'white',
        opacity = 0.7,
        marginX = 20,
        marginY = 20,
        fontFile = null
      } = options;

      // Construire le filtre texte
      const textFilter = `drawtext=text='${text}'` +
        `:fontsize=${fontSize}` +
        `:fontcolor=${color}@${opacity}` +
        (fontFile ? `:fontfile=${fontFile}` : '') +
        `:${this.getTextPosition(position, marginX, marginY)}`;

      const command = ffmpeg(inputPath)
        .videoFilters(textFilter)
        .outputOptions([
          '-c:v libx264',
          '-preset medium',
          '-crf 23',
          '-c:a copy'
        ])
        .on('start', (commandLine) => {
          console.log('Commande FFmpeg:', commandLine);
        })
        .on('progress', (progress) => {
          console.log('Progression:', Math.round(progress.percent) + '%');
        })
        .on('end', () => {
          resolve({ success: true, message: 'Filigrane texte ajouté avec succès', outputPath });
        })
        .on('error', (err) => {
          resolve({ success: false, message: `Erreur FFmpeg: ${err.message}` });
        })
        .save(outputPath);
    });
  }

  /**
   * Ajoute plusieurs filigranes sur une vidéo
   * @param {string} inputPath - Chemin de la vidéo source
   * @param {string} outputPath - Chemin de la vidéo de sortie
   * @param {Array} watermarks - Tableau de filigranes
   */
  async addMultipleWatermarks(inputPath, outputPath, watermarks) {
    return new Promise((resolve, reject) => {
      let filterComplex = '';
      let inputIndex = 1;

      watermarks.forEach((watermark, index) => {
        if (watermark.type === 'image') {
          const filter = this.buildVideoFilter(
            watermark.path,
            watermark.position,
            watermark.scale,
            watermark.opacity,
            watermark.marginX || 20,
            watermark.marginY || 20,
            index
          );
          filterComplex += (filterComplex ? ';' : '') + filter;
          inputIndex++;
        }
      });

      const command = ffmpeg(inputPath)
        .outputOptions([
          '-filter_complex', filterComplex,
          '-map 0:v',
          '-map 0:a?',
          '-c:v libx264',
          '-preset medium',
          '-crf 23',
          '-c:a copy'
        ])
        .on('start', (commandLine) => {
          console.log('Commande FFmpeg:', commandLine);
        })
        .on('progress', (progress) => {
          console.log('Progression:', Math.round(progress.percent) + '%');
        })
        .on('end', () => {
          resolve({ success: true, message: 'Filigranes multiples ajoutés avec succès', outputPath });
        })
        .on('error', (err) => {
          resolve({ success: false, message: `Erreur FFmpeg: ${err.message}` });
        })
        .save(outputPath);
    });
  }

  // Méthodes utilitaires
  buildVideoFilter(watermarkPath, position, scale, opacity, marginX, marginY, index = 0) {
    const positions = this.getImagePosition(position, marginX, marginY);
    return `[1:v]scale=iw*${scale}:-1[wm${index}];[0:v][wm${index}]overlay=${positions.x}:${positions.y}`;
  }

  getImagePosition(position, marginX, marginY) {
    const positions = {
      'top-left': { x: `${marginX}`, y: `${marginY}` },
      'top-right': { x: `W-w-${marginX}`, y: `${marginY}` },
      'bottom-left': { x: `${marginX}`, y: `H-h-${marginY}` },
      'bottom-right': { x: `W-w-${marginX}`, y: `H-h-${marginY}` },
      'center': { x: '(W-w)/2', y: '(H-h)/2' }
    };
    return positions[position] || positions['bottom-right'];
  }

  getTextPosition(position, marginX, marginY) {
    const positions = {
      'top-left': `x=${marginX}:y=${marginY}`,
      'top-right': `x=w-tw-${marginX}:y=${marginY}`,
      'bottom-left': `x=${marginX}:y=h-th-${marginY}`,
      'bottom-right': `x=w-tw-${marginX}:y=h-th-${marginY}`,
      'center': 'x=(w-tw)/2:y=(h-th)/2'
    };
    return positions[position] || positions['bottom-right'];
  }
}

module.exports = new VideoWatermark();

