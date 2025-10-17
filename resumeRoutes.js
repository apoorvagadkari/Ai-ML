const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const resumeParser = require('../services/resumeParser');
const keywordExtractor = require('../services/keywordExtractor');

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'resume-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: process.env.MAX_FILE_SIZE || 5 * 1024 * 1024 // 5MB default
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /pdf|doc|docx/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb(new Error('Only PDF and DOCX files are allowed!'));
    }
  }
});

// POST /api/resume/upload - Upload and parse resume
router.post('/upload', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    console.log('📄 Processing resume:', req.file.originalname);

    // Parse resume text
    const resumeText = await resumeParser.parseResume(req.file.path);

    if (!resumeText || resumeText.trim().length === 0) {
      return res.status(400).json({ error: 'Could not extract text from resume' });
    }

    // Extract keywords using AI
    const keywords = await keywordExtractor.extractKeywords(resumeText);

    res.json({
      success: true,
      filename: req.file.originalname,
      keywords: keywords,
      textPreview: resumeText.substring(0, 500) + '...'
    });

  } catch (error) {
    console.error('Error processing resume:', error);
    res.status(500).json({
      error: 'Failed to process resume',
      message: error.message
    });
  }
});

// POST /api/resume/parse-text - Parse text directly (for testing)
router.post('/parse-text', async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'No text provided' });
    }

    const keywords = await keywordExtractor.extractKeywords(text);

    res.json({
      success: true,
      keywords: keywords
    });

  } catch (error) {
    console.error('Error parsing text:', error);
    res.status(500).json({
      error: 'Failed to parse text',
      message: error.message
    });
  }
});

module.exports = router;
