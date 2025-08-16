# LinkedIn Profile Scraper

A Chrome extension and backend system for scraping LinkedIn profiles and storing the data.

## Features

- Chrome extension with popup interface
- Automatic LinkedIn profile scraping
- Extracts: Name, Bio, Bio Line, Location, Followers, Connections
- Backend API with SQLite database
- In-memory storage (data cleared on server restart)

## Project Structure

```
linkedinScraper/
├── backend/               # Backend server
│   ├── models/
│   │   └── Profile.js     # Database model
│   ├── routes/
│   │   └── Profiles.js    # API routes
│   └── server.js         # Express server
├── extension/            # Chrome extension
│   ├── background.js     # Extension background script
│   ├── content.js        # LinkedIn page content script
│   ├── manifest.json     # Extension manifest
│   ├── popup.html        # Extension popup UI
│   ├── popup.js          # Popup logic
│   └── icons/            # Extension icons
└── package.json          # Node.js dependencies
```

## Setup

### Backend
1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   cd backend
   node server.js
   ```

3. Server runs on `http://localhost:5000`

### Chrome Extension
1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the `extension` folder
5. The extension will appear in your Chrome toolbar

## Usage

1. **Start the backend server** (Step 2 from Setup)
2. **Log in to LinkedIn** in Chrome
3. **Open the extension popup** and paste LinkedIn profile URLs (one per line)
4. **Click "Start Scraping"** - the extension will open each profile and extract data
5. **View results** at `http://localhost:5000/profiles/html`

## API Endpoints

- `GET /profiles` - Get all profiles (JSON)
- `GET /profiles/html` - Get all profiles (HTML table)
- `POST /profiles` - Create/update profile

## Data Fields

- **Name**: Profile name
- **Bio**: Current position/title (displayed as "About")
- **Bio Line**: Profile headline
- **Location**: Geographic location
- **Followers**: Follower count
- **Connections**: Connection count
- **URL**: LinkedIn profile URL

## Notes

- Uses in-memory SQLite database - data is cleared when server stops
- Requires manual LinkedIn login before scraping
- Opens profiles in parallel for faster scraping
- CORS enabled for Chrome extension requests

## Technologies

- **Backend**: Node.js, Express, Sequelize, SQLite
- **Frontend**: Chrome Extension (Manifest V3)
- **Database**: SQLite (in-memory)
