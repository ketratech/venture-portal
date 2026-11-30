module.exports = async (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // For production, implement real upload to Google Drive
    // This would use googleapis with multipart upload

    const { name, mimeType, content } = req.body;

    // Mock response
    const mockFile = {
      id: `uploaded-${Date.now()}`,
      name: name || 'Untitled',
      mimeType: mimeType || 'application/octet-stream',
      thumbnailLink: `https://via.placeholder.com/120x160/3b82f6/ffffff?text=${encodeURIComponent(name?.slice(0, 4) || 'FILE')}`,
      modifiedTime: new Date().toISOString(),
      size: content?.length?.toString() || '0'
    };

    return res.status(200).json({ file: mockFile });
  } catch (error) {
    console.error('Upload error:', error);
    return res.status(500).json({ error: 'Failed to upload file', details: error.message });
  }
};
