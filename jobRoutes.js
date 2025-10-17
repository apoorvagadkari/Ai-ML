const express = require('express');
const router = express.Router();
// const indeedService = require('../services/indeedService'); // Old
const adzunaService = require('../services/adzunaService'); // New - Real-time data!

// GET /api/jobs/search - Search jobs on Indeed
router.get('/search', async (req, res) => {
  try {
    const { keywords, location = 'United States', limit = 20 } = req.query;

    if (!keywords) {
      return res.status(400).json({ error: 'Keywords parameter is required' });
    }

    console.log(`🔍 Searching jobs for: ${keywords} in ${location}`);

    const jobs = await adzunaService.searchJobs(keywords, location, limit);

    res.json({
      success: true,
      count: jobs.length,
      keywords: keywords,
      location: location,
      jobs: jobs
    });

  } catch (error) {
    console.error('Error searching jobs:', error);
    res.status(500).json({
      error: 'Failed to search jobs',
      message: error.message
    });
  }
});

// GET /api/jobs/search-by-title - Search jobs by specific title
router.get('/search-by-title', async (req, res) => {
  try {
    const { title, location = 'United States', limit = 20 } = req.query;

    if (!title) {
      return res.status(400).json({ error: 'Title parameter is required' });
    }

    console.log(`🎯 Searching jobs by title: ${title} in ${location}`);

    const jobs = await adzunaService.searchJobsByTitle(title, location, limit);

    res.json({
      success: true,
      count: jobs.length,
      title: title,
      location: location,
      jobs: jobs
    });

  } catch (error) {
    console.error('Error searching jobs by title:', error);
    res.status(500).json({
      error: 'Failed to search jobs by title',
      message: error.message
    });
  }
});

module.exports = router;
