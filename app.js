// API Base URL
const API_BASE = 'http://localhost:3000/api';

// State
let currentKeywords = [];
let currentJobs = [];
let savedJobs = JSON.parse(localStorage.getItem('savedJobs') || '[]');

// DOM Elements
const resumeInput = document.getElementById('resumeInput');
const uploadBtn = document.getElementById('uploadBtn');
const fileInfo = document.getElementById('fileInfo');
const loadingSpinner = document.getElementById('loadingSpinner');
const keywordsSection = document.getElementById('keywordsSection');
const skillsContainer = document.getElementById('skillsContainer');
const technologiesContainer = document.getElementById('technologiesContainer');
const jobTitlesContainer = document.getElementById('jobTitlesContainer');
const searchKeywordsBtn = document.getElementById('searchKeywordsBtn');
const jobTitleInput = document.getElementById('jobTitleInput');
const locationInput = document.getElementById('locationInput');
const searchTitleBtn = document.getElementById('searchTitleBtn');
const resultsSection = document.getElementById('resultsSection');
const resultsCount = document.getElementById('resultsCount');
const jobsContainer = document.getElementById('jobsContainer');
const noResults = document.getElementById('noResults');
const sortFilter = document.getElementById('sortFilter');
const typeFilter = document.getElementById('typeFilter');
const savedSection = document.getElementById('savedSection');
const savedJobsContainer = document.getElementById('savedJobsContainer');
const savedCount = document.getElementById('savedCount');
const toast = document.getElementById('toast');

// Event Listeners
uploadBtn.addEventListener('click', () => resumeInput.click());
resumeInput.addEventListener('change', handleResumeUpload);
searchKeywordsBtn.addEventListener('click', searchByKeywords);
searchTitleBtn.addEventListener('click', searchByTitle);
sortFilter.addEventListener('change', applyFilters);
typeFilter.addEventListener('change', applyFilters);
jobTitleInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchByTitle();
});

// Initialize
updateSavedJobsDisplay();

/**
 * Handle resume file upload
 */
async function handleResumeUpload() {
    const file = resumeInput.files[0];
    
    if (!file) return;

    fileInfo.textContent = `Selected: ${file.name}`;
    loadingSpinner.classList.remove('hidden');
    keywordsSection.classList.add('hidden');

    const formData = new FormData();
    formData.append('resume', file);

    try {
        const response = await fetch(`${API_BASE}/resume/upload`, {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            currentKeywords = data.keywords;
            displayKeywords(data.keywords);
            keywordsSection.classList.remove('hidden');
            showToast('Resume analyzed successfully!', 'success');
        } else {
            showToast('Error: ' + data.error, 'error');
        }
    } catch (error) {
        console.error('Upload error:', error);
        showToast('Failed to upload resume', 'error');
    } finally {
        loadingSpinner.classList.add('hidden');
    }
}

/**
 * Display extracted keywords
 */
function displayKeywords(keywords) {
    // Display skills
    skillsContainer.innerHTML = '';
    if (keywords.skills && keywords.skills.length > 0) {
        keywords.skills.forEach(skill => {
            const tag = document.createElement('span');
            tag.className = 'tag';
            tag.textContent = skill;
            skillsContainer.appendChild(tag);
        });
    } else {
        skillsContainer.innerHTML = '<span class="tag">No skills found</span>';
    }

    // Display technologies
    technologiesContainer.innerHTML = '';
    if (keywords.technologies && keywords.technologies.length > 0) {
        keywords.technologies.forEach(tech => {
            const tag = document.createElement('span');
            tag.className = 'tag';
            tag.textContent = tech;
            technologiesContainer.appendChild(tag);
        });
    } else {
        technologiesContainer.innerHTML = '<span class="tag">No technologies found</span>';
    }

    // Display job titles
    jobTitlesContainer.innerHTML = '';
    if (keywords.jobTitles && keywords.jobTitles.length > 0) {
        keywords.jobTitles.forEach(title => {
            const tag = document.createElement('span');
            tag.className = 'tag';
            tag.textContent = title;
            jobTitlesContainer.appendChild(tag);
        });
    } else {
        jobTitlesContainer.innerHTML = '<span class="tag">No job titles found</span>';
    }
}

/**
 * Search jobs using extracted keywords
 */
async function searchByKeywords() {
    if (!currentKeywords || Object.keys(currentKeywords).length === 0) {
        showToast('Please upload a resume first', 'error');
        return;
    }

    // Combine all keywords into search string
    const allKeywords = [
        ...(currentKeywords.skills || []),
        ...(currentKeywords.technologies || []),
        ...(currentKeywords.jobTitles || [])
    ].join(' ');

    if (!allKeywords) {
        showToast('No keywords found to search', 'error');
        return;
    }

    const location = locationInput.value || 'United States';
    await searchJobs(allKeywords, location);
}

/**
 * Search jobs by title
 */
async function searchByTitle() {
    const title = jobTitleInput.value.trim();

    if (!title) {
        showToast('Please enter a job title', 'error');
        return;
    }

    const location = locationInput.value || 'United States';
    await searchJobs(title, location);
}

/**
 * Search jobs via API
 */
async function searchJobs(keywords, location) {
    resultsSection.classList.remove('hidden');
    jobsContainer.innerHTML = '<div class="spinner"><div class="spinner-circle"></div><p>Searching for jobs...</p></div>';
    noResults.classList.add('hidden');

    try {
        const response = await fetch(
            `${API_BASE}/jobs/search?keywords=${encodeURIComponent(keywords)}&location=${encodeURIComponent(location)}&limit=20`
        );

        const data = await response.json();

        if (data.success && data.jobs.length > 0) {
            currentJobs = data.jobs;
            displayJobs(data.jobs);
            resultsCount.textContent = `Found ${data.jobs.length} jobs`;
            showToast(`Found ${data.jobs.length} jobs!`, 'success');
        } else {
            currentJobs = [];
            jobsContainer.innerHTML = '';
            noResults.classList.remove('hidden');
            resultsCount.textContent = '0 jobs found';
        }
    } catch (error) {
        console.error('Search error:', error);
        showToast('Failed to search jobs', 'error');
        jobsContainer.innerHTML = '';
        noResults.classList.remove('hidden');
    }
}

/**
 * Display job cards
 */
function displayJobs(jobs) {
    jobsContainer.innerHTML = '';

    jobs.forEach(job => {
        const jobCard = createJobCard(job);
        jobsContainer.appendChild(jobCard);
    });
}

/**
 * Create a job card element
 */
function createJobCard(job) {
    const card = document.createElement('div');
    card.className = 'job-card';

    const isSaved = savedJobs.some(saved => saved.id === job.id);

    card.innerHTML = `
        <div class="job-header">
            <div>
                <div class="job-title">${job.title}</div>
                <div class="job-company">${job.company}</div>
            </div>
            <button class="save-btn ${isSaved ? 'saved' : ''}" data-id="${job.id}">
                ${isSaved ? '⭐' : '☆'}
            </button>
        </div>
        <div class="job-meta">
            <span class="meta-item">📍 ${job.location}</span>
            <span class="meta-item">💰 ${job.salary}</span>
            <span class="meta-item">📅 ${job.posted}</span>
        </div>
        <div class="job-description">
            ${job.description.substring(0, 200)}${job.description.length > 200 ? '...' : ''}
        </div>
        <div class="job-footer">
            <span class="job-type">${job.type}</span>
            <a href="${job.url}" target="_blank" class="apply-btn">Apply Now →</a>
        </div>
    `;

    // Add save button functionality
    const saveBtn = card.querySelector('.save-btn');
    saveBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSaveJob(job, saveBtn);
    });

    return card;
}

/**
 * Toggle save/unsave job
 */
function toggleSaveJob(job, button) {
    const index = savedJobs.findIndex(saved => saved.id === job.id);

    if (index > -1) {
        // Unsave
        savedJobs.splice(index, 1);
        button.classList.remove('saved');
        button.textContent = '☆';
        showToast('Job removed from saved', 'success');
    } else {
        // Save
        savedJobs.push(job);
        button.classList.add('saved');
        button.textContent = '⭐';
        showToast('Job saved!', 'success');
    }

    localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
    updateSavedJobsDisplay();
}

/**
 * Apply filters and sorting
 */
function applyFilters() {
    let filteredJobs = [...currentJobs];

    // Filter by type
    const typeValue = typeFilter.value;
    if (typeValue !== 'all') {
        filteredJobs = filteredJobs.filter(job => job.type === typeValue);
    }

    // Sort
    const sortValue = sortFilter.value;
    if (sortValue === 'company') {
        filteredJobs.sort((a, b) => a.company.localeCompare(b.company));
    } else if (sortValue === 'title') {
        filteredJobs.sort((a, b) => a.title.localeCompare(b.title));
    }

    displayJobs(filteredJobs);
    resultsCount.textContent = `Showing ${filteredJobs.length} of ${currentJobs.length} jobs`;
}

/**
 * Update saved jobs display
 */
function updateSavedJobsDisplay() {
    savedCount.textContent = savedJobs.length;

    if (savedJobs.length > 0) {
        savedSection.classList.remove('hidden');
        savedJobsContainer.innerHTML = '';
        savedJobs.forEach(job => {
            const jobCard = createJobCard(job);
            savedJobsContainer.appendChild(jobCard);
        });
    } else {
        savedSection.classList.add('hidden');
    }
}

/**
 * Show toast notification
 */
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.remove('hidden');

    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}
