// For real Drive access: npm i googleapis, then uncomment
// const { google } = require('googleapis');

// Mock data for demonstration (replace with real Google Drive API calls)
const MOCK_FILES = [
  {
    id: 'mock-file-1',
    name: 'Pitch Deck v1.pdf',
    mimeType: 'application/pdf',
    thumbnailLink: 'https://via.placeholder.com/120x160/3b82f6/ffffff?text=PDF',
    modifiedTime: '2024-01-15T10:30:00Z',
    size: '2450000'
  },
  {
    id: 'mock-file-2',
    name: 'Product Roadmap.png',
    mimeType: 'image/png',
    thumbnailLink: 'https://via.placeholder.com/120x160/10b981/ffffff?text=IMG',
    modifiedTime: '2024-01-14T14:20:00Z',
    size: '1200000'
  },
  {
    id: 'mock-file-3',
    name: 'Financial Model.xlsx',
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    thumbnailLink: 'https://via.placeholder.com/120x160/f59e0b/ffffff?text=XLS',
    modifiedTime: '2024-01-13T09:15:00Z',
    size: '890000'
  },
  {
    id: 'mock-file-4',
    name: 'User Research Notes.pdf',
    mimeType: 'application/pdf',
    thumbnailLink: 'https://via.placeholder.com/120x160/8b5cf6/ffffff?text=PDF',
    modifiedTime: '2024-01-12T16:45:00Z',
    size: '3200000'
  },
  {
    id: 'mock-file-5',
    name: 'Brand Assets.zip',
    mimeType: 'application/zip',
    thumbnailLink: 'https://via.placeholder.com/120x160/ef4444/ffffff?text=ZIP',
    modifiedTime: '2024-01-11T11:00:00Z',
    size: '15600000'
  },
  {
    id: 'mock-file-6',
    name: 'Contract Draft.pdf',
    mimeType: 'application/pdf',
    thumbnailLink: 'https://via.placeholder.com/120x160/3b82f6/ffffff?text=PDF',
    modifiedTime: '2024-01-10T08:30:00Z',
    size: '1800000'
  },
  {
    id: 'mock-file-7',
    name: 'Team Photo.jpg',
    mimeType: 'image/jpeg',
    thumbnailLink: 'https://via.placeholder.com/120x160/10b981/ffffff?text=JPG',
    modifiedTime: '2024-01-09T13:20:00Z',
    size: '3400000'
  },
  {
    id: 'mock-file-8',
    name: 'API Documentation.pdf',
    mimeType: 'application/pdf',
    thumbnailLink: 'https://via.placeholder.com/120x160/8b5cf6/ffffff?text=PDF',
    modifiedTime: '2024-01-08T10:00:00Z',
    size: '2100000'
  }
];

module.exports = async (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // For production, use real Google Drive API:
    /*
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/drive.readonly'],
    });

    const drive = google.drive({ version: 'v3', auth });
    const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID;

    const response = await drive.files.list({
      q: `'${folderId}' in parents and trashed = false`,
      fields: 'files(id, name, mimeType, thumbnailLink, modifiedTime, size)',
      pageSize: 100,
    });

    return res.status(200).json({ files: response.data.files });
    */

    // Return mock data for demo
    return res.status(200).json({ files: MOCK_FILES });
  } catch (error) {
    console.error('Drive API error:', error);
    return res.status(500).json({ error: 'Failed to fetch files', details: error.message });
  }
};
