# 🎯 AI Job Matcher

A production-ready full-stack JavaScript application that uses AI to extract keywords from resumes and automatically searches for relevant jobs on Indeed.

## ✨ Features

- 📄 **Resume Upload & Parsing** - Upload PDF or DOCX resumes
- 🤖 **AI-Powered Keyword Extraction** - Uses OpenAI to extract skills, technologies, and job titles
- 🔍 **Dual Search Mode**:
  - Search by extracted keywords from resume
  - Manual search by job title
- 💼 **Indeed Job Integration** - Real-time job listings from Indeed
- ⭐ **Save Favorite Jobs** - Bookmark jobs for later (stored in browser)
- 🎨 **Modern UI** - Responsive, clean interface with smooth animations
- 🚀 **Production Ready** - Error handling, rate limiting, and validation

## 🛠️ Tech Stack

### Frontend
- Vanilla JavaScript (ES6+)
- HTML5 & CSS3
- Responsive Design

### Backend
- Node.js & Express
- File Upload (Multer)
- PDF Parser (pdf-parse)
- DOCX Parser (mammoth)
- OpenAI API (GPT-3.5)
- Indeed Jobs API (via RapidAPI)
- Rate Limiting & CORS

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- OpenAI API Key
- RapidAPI Key (for Indeed API)

## 🚀 Installation

### 1. Clone or Navigate to Project

```bash
cd JobsTakenFromResume
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your API keys:

```env
# OpenAI API Key for resume keyword extraction
OPENAI_API_KEY=sk-your-openai-api-key-here

# RapidAPI Key for Indeed Job Search
# Get from: https://rapidapi.com/letscrape-6bRBa3QguO5/api/indeed-api/
RAPIDAPI_KEY=your-rapidapi-key-here

# Server Configuration
PORT=3000
NODE_ENV=development

# File Upload Configuration (5MB default)
MAX_FILE_SIZE=5242880
```

### 4. Get API Keys

#### OpenAI API Key:
1. Go to https://platform.openai.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste into `.env`

#### RapidAPI Key (Indeed API):
1. Go to https://rapidapi.com/
2. Sign up for free account
3. Subscribe to "Indeed API" by LetscrapeAPI
   - Link: https://rapidapi.com/letscrape-6bRBa3QguO5/api/indeed-api/
4. Copy your RapidAPI key
5. Paste into `.env`

> **Note:** The app will work with mock data if API keys are not configured, perfect for testing!

## ▶️ Running the Application

### Development Mode (with auto-reload):

```bash
npm run dev
```

### Production Mode:

```bash
npm start
```

The server will start on **http://localhost:3000**

## 📖 Usage Guide

### 1. Upload Resume
1. Click "Choose Resume (PDF/DOCX)" button
2. Select your PDF or DOCX resume file
3. Wait for AI to analyze and extract keywords

### 2. View Extracted Keywords
- **Skills**: Programming languages, soft skills, etc.
- **Technologies**: Frameworks, tools, platforms
- **Job Titles**: Positions from your experience

### 3. Search for Jobs

**Option A: Search by Keywords (from resume)**
- Click "Search Jobs with These Keywords"
- App automatically searches using all extracted keywords

**Option B: Manual Title Search**
- Enter specific job title (e.g., "Software Engineer")
- Enter location (e.g., "New York" or "Remote")
- Click "Search Jobs"

### 4. Browse & Filter Results
- View job listings with company, location, salary
- Filter by job type (Full-time, Contract, Part-time)
- Sort by Most Recent, Company Name, or Job Title

### 5. Save Favorite Jobs
- Click the star (☆) icon on any job card
- Saved jobs persist in browser (localStorage)
- View all saved jobs in "Saved Jobs" section

## 📁 Project Structure

```
JobsTakenFromResume/
├── client/                  # Frontend files
│   ├── index.html          # Main HTML file
│   ├── styles.css          # Styling
│   └── app.js              # Client-side JavaScript
├── server/                  # Backend files
│   ├── server.js           # Express server
│   ├── routes/             # API routes
│   │   ├── resumeRoutes.js # Resume upload & parsing
│   │   └── jobRoutes.js    # Job search endpoints
│   ├── services/           # Business logic
│   │   ├── resumeParser.js # PDF/DOCX parsing
│   │   ├── keywordExtractor.js # AI keyword extraction
│   │   └── indeedService.js    # Indeed API integration
│   └── uploads/            # Temporary file storage
├── .env                     # Environment variables (create this)
├── .env.example            # Environment template
├── .gitignore              # Git ignore rules
├── package.json            # Dependencies
└── README.md               # This file
```

## 🔌 API Endpoints

### Resume Endpoints

**POST** `/api/resume/upload`
- Upload and parse resume file
- Extracts keywords using AI
- Returns: `{ success, filename, keywords, textPreview }`

**POST** `/api/resume/parse-text`
- Parse text directly (for testing)
- Body: `{ text: "resume text..." }`
- Returns: `{ success, keywords }`

### Job Search Endpoints

**GET** `/api/jobs/search`
- Search jobs by keywords
- Query params: `keywords`, `location`, `limit`
- Returns: `{ success, count, jobs }`

**GET** `/api/jobs/search-by-title`
- Search jobs by specific title
- Query params: `title`, `location`, `limit`
- Returns: `{ success, count, jobs }`

### Health Check

**GET** `/api/health`
- Check server status
- Returns: `{ status: "ok", message: "Server is running" }`

## 🎨 Features in Detail

### AI Keyword Extraction
- Uses OpenAI GPT-3.5-turbo for intelligent parsing
- Categorizes keywords into:
  - Technical skills
  - Technologies & frameworks
  - Job titles & positions
  - Certifications
  - Industries
- Fallback to regex-based extraction if OpenAI unavailable

### Resume Parsing
- Supports PDF and DOCX formats
- Extracts plain text for analysis
- Automatic cleanup after processing
- File size limit (5MB default)

### Job Search
- Indeed API integration via RapidAPI
- Mock data fallback for testing
- Customizable location and result limit
- Real-time search results

### Saved Jobs
- Bookmark favorite listings
- Persistent storage (browser localStorage)
- Easy unsave functionality
- Separate saved jobs view

## 🔒 Security Features

- Rate limiting (100 requests per 15 minutes)
- File type validation (PDF/DOCX only)
- File size limits
- CORS configuration
- Environment variable protection
- Error handling & logging

## 🐛 Troubleshooting

### "Failed to upload resume"
- Check file format (must be PDF or DOCX)
- Ensure file is under 5MB
- Check server logs for errors

### "No jobs found"
- Try different keywords or location
- Check RapidAPI key is valid
- Ensure you have API credits

### "OpenAI error"
- Verify OpenAI API key is correct
- Check you have available credits
- App will use fallback extraction if needed

### Server won't start
- Check if port 3000 is available
- Verify all dependencies are installed (`npm install`)
- Check `.env` file exists

## 🚀 Deployment

### Local Production
```bash
NODE_ENV=production npm start
```

### Deploy to Heroku
```bash
# Install Heroku CLI
heroku create your-app-name
heroku config:set OPENAI_API_KEY=your_key
heroku config:set RAPIDAPI_KEY=your_key
git push heroku main
```

### Deploy to Vercel/Netlify
- Frontend can be deployed as static site
- Backend requires Node.js hosting

## 📝 Future Enhancements

- [ ] User authentication & accounts
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Email job alerts
- [ ] Application tracking
- [ ] Resume templates & builder
- [ ] LinkedIn integration
- [ ] Advanced filters (salary range, experience level)
- [ ] Job recommendations algorithm

## 🤝 Contributing

Contributions welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use for personal or commercial projects

## 🙋 Support

If you encounter any issues or have questions:
1. Check the Troubleshooting section
2. Review server logs (`console`)
3. Ensure API keys are configured correctly
4. Check that dependencies are installed

## 📧 Contact

For questions or feedback, please open an issue on the repository.

---

**Built with ❤️ using JavaScript, Node.js, and AI**

Happy Job Hunting! 🎯💼✨
