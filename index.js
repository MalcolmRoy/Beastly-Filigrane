const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const imageWatermark = require('./imageWatermark');
const videoWatermark = require('./videoWatermark');

const app = express();
app.use(express.json());
app.use(cors());

// Créer les dossiers nécessaires
const uploadsDir = path.join(__dirname, 'uploads');
const outputsDir = path.join(__dirname, 'outputs');

if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);
if (!fs.existsSync(outputsDir)) fs.mkdirSync(outputsDir);

// Configuration Multer pour les uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 100 * 1024 * 1024 } // 100MB max
});

// ROUTES POUR LES IMAGES

/**
 * POST /api/image/text-watermark
 * Ajouter un filigrane texte à une image
 */
app.post('/api/image/text-watermark', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Aucune image fournie' });
    }

    const { text, position, fontSize, color, opacity, margin } = req.body;
    const inputPath = req.file.path;
    const outputPath = path.join(outputsDir, 'image_' + Date.now() + '.jpg');

    const result = await imageWatermark.addTextWatermark(inputPath, outputPath, {
      text: text || '© Watermark',
      position: position || 'bottom-right',
      fontSize: parseInt(fontSize) || 24,
      color: color || '#FFFFFF',
      opacity: parseFloat(opacity) || 0.7,
      margin: parseInt(margin) || 20
    });

    // Supprimer le fichier temporaire
    fs.unlinkSync(inputPath);

    // N'envoyer que le nom du fichier au client
    if (result.success && result.outputPath) {
      result.filename = path.basename(result.outputPath);
    }
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * POST /api/image/image-watermark
 * Ajouter un filigrane image à une image
 */
app.post('/api/image/image-watermark', upload.fields([
  { name: 'image', maxCount: 1 },
  { name: 'watermark', maxCount: 1 }
]), async (req, res) => {
  try {
    if (!req.files.image || !req.files.watermark) {
      return res.status(400).json({ success: false, message: 'Image et filigrane requis' });
    }

    const { position, opacity, margin, scale } = req.body;
    const inputPath = req.files.image[0].path;
    const watermarkPath = req.files.watermark[0].path;
    const outputPath = path.join(outputsDir, 'image_' + Date.now() + '.jpg');

    const result = await imageWatermark.addImageWatermark(
      inputPath,
      outputPath,
      watermarkPath,
      {
        position: position || 'bottom-right',
        opacity: parseFloat(opacity) || 0.7,
        margin: parseInt(margin) || 20,
        scale: parseFloat(scale) || 1
      }
    );

    // Supprimer les fichiers temporaires
    fs.unlinkSync(inputPath);
    fs.unlinkSync(watermarkPath);

    // N'envoyer que le nom du fichier au client
    if (result.success && result.outputPath) {
      result.filename = path.basename(result.outputPath);
    }
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * POST /api/image/pattern-watermark
 * Ajouter un filigrane pattern répété à une image
 */
app.post('/api/image/pattern-watermark', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Aucune image fournie' });
    }

    const { text, density, fontSize, color, opacity, rotation } = req.body;
    const inputPath = req.file.path;
    const outputPath = path.join(outputsDir, 'pattern_' + Date.now() + '.jpg');

    const result = await imageWatermark.addPatternWatermark(inputPath, outputPath, {
      text: text || '© Watermark',
      density: parseFloat(density) || 0.1,
      fontSize: parseInt(fontSize) || 24,
      color: color || '#FFFFFF',
      opacity: parseFloat(opacity) || 0.3,
      rotation: parseInt(rotation) || -45
    });

    fs.unlinkSync(inputPath);

    // N'envoyer que le nom du fichier au client
    if (result.success && result.outputPath) {
      result.filename = path.basename(result.outputPath);
    }
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ROUTES POUR LES VIDÉOS

/**
 * POST /api/video/image-watermark
 * Ajouter un filigrane image à une vidéo
 */
app.post('/api/video/image-watermark', upload.fields([
  { name: 'video', maxCount: 1 },
  { name: 'watermark', maxCount: 1 }
]), async (req, res) => {
  try {
    if (!req.files.video || !req.files.watermark) {
      return res.status(400).json({ success: false, message: 'Vidéo et filigrane requis' });
    }

    const { position, scale, opacity, marginX, marginY } = req.body;
    const inputPath = req.files.video[0].path;
    const watermarkPath = req.files.watermark[0].path;
    const outputPath = path.join(outputsDir, 'video_' + Date.now() + '.mp4');

    const result = await videoWatermark.addImageWatermark(
      inputPath,
      outputPath,
      watermarkPath,
      {
        position: position || 'bottom-right',
        scale: parseFloat(scale) || 0.15,
        opacity: parseFloat(opacity) || 0.7,
        marginX: parseInt(marginX) || 20,
        marginY: parseInt(marginY) || 20
      }
    );

    fs.unlinkSync(inputPath);
    fs.unlinkSync(watermarkPath);

    // N'envoyer que le nom du fichier au client
    if (result.success && result.outputPath) {
      result.filename = path.basename(result.outputPath);
    }
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * POST /api/video/text-watermark
 * Ajouter un filigrane texte à une vidéo
 */
app.post('/api/video/text-watermark', upload.single('video'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Aucune vidéo fournie' });
    }

    const { text, position, fontSize, color, opacity, marginX, marginY } = req.body;
    const inputPath = req.file.path;
    const outputPath = path.join(outputsDir, 'video_' + Date.now() + '.mp4');

    const result = await videoWatermark.addTextWatermark(inputPath, outputPath, {
      text: text || '© Watermark',
      position: position || 'bottom-right',
      fontSize: parseInt(fontSize) || 24,
      color: color || 'white',
      opacity: parseFloat(opacity) || 0.7,
      marginX: parseInt(marginX) || 20,
      marginY: parseInt(marginY) || 20
    });

    fs.unlinkSync(inputPath);

    // N'envoyer que le nom du fichier au client
    if (result.success && result.outputPath) {
      result.filename = path.basename(result.outputPath);
    }
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ROUTE DE TÉLÉCHARGEMENT
app.get('/api/download/:filename', (req, res) => {
  const file = path.join(outputsDir, req.params.filename);
  if (fs.existsSync(file)) {
    const ext = path.extname(file).toLowerCase();
    
    // Définir le type MIME correct
    let contentType = 'application/octet-stream';
    if (ext === '.mp4' || ext === '.avi' || ext === '.mkv' || ext === '.mov') {
      contentType = 'video/mp4';
    } else if (ext === '.jpg' || ext === '.jpeg') {
      contentType = 'image/jpeg';
    } else if (ext === '.png') {
      contentType = 'image/png';
    } else if (ext === '.gif') {
      contentType = 'image/gif';
    }
    
    res.setHeader('Content-Type', contentType);
    res.sendFile(file, (err) => {
      if (err) {
        res.status(500).json({ success: false, message: 'Erreur lors du téléchargement' });
      }
    });
  } else {
    res.status(404).json({ success: false, message: 'Fichier non trouvé' });
  }
});

// ROUTE D'ACCUEIL
app.get('/', (req, res) => {
  res.json({
    message: 'Watermark API - Application de filigrane pour images et vidéos',
    version: '1.0.0',
    endpoints: {
      images: {
        'POST /api/image/text-watermark': 'Ajouter un filigrane texte à une image',
        'POST /api/image/image-watermark': 'Ajouter un filigrane image à une image',
        'POST /api/image/pattern-watermark': 'Ajouter un pattern répété à une image'
      },
      videos: {
        'POST /api/video/image-watermark': 'Ajouter un filigrane image à une vidéo',
        'POST /api/video/text-watermark': 'Ajouter un filigrane texte à une vidéo'
      },
      utilities: {
        'GET /health': 'Vérifier l\'état du serveur',
        'GET /api/download/:filename': 'Télécharger un fichier traité'
      }
    },
    documentation: 'Voir README.md pour plus d\'informations',
    examples: 'See examples/ folder for usage examples'
  });
});

// ROUTE DE SANTÉ
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Watermark API is running' });
});

// DÉMARRAGE DU SERVEUR
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur Watermark API démarré sur le port ${PORT}`);
  console.log(`📸 Endpoints disponibles:`);
  console.log(`   - POST http://localhost:${PORT}/api/image/text-watermark`);
  console.log(`   - POST http://localhost:${PORT}/api/image/image-watermark`);
  console.log(`   - POST http://localhost:${PORT}/api/image/pattern-watermark`);
  console.log(`   - POST http://localhost:${PORT}/api/video/image-watermark`);
  console.log(`   - POST http://localhost:${PORT}/api/video/text-watermark`);
  console.log(`   - GET  http://localhost:${PORT}/api/download/:filename`);
});

module.exports = app;

