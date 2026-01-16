const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware to parse JSON
app.use(express.json());

// Path to store data
const dataFile = path.join(__dirname, 'joinData.json');

// Ensure data file exists
if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, JSON.stringify([]));
}

// POST endpoint to handle form submission
app.post('/api/join', (req, res) => {
  const { name, email, contact } = req.body;

  // Validate input
  if (!name || !email || !contact) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: 'Invalid email format.' });
  }

  // Read existing data
  let data = [];
  try {
    const fileContent = fs.readFileSync(dataFile, 'utf8');
    data = JSON.parse(fileContent);
  } catch (error) {
    console.error('Error reading data file:', error);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }

  // Add new entry
  const newEntry = {
    name,
    email,
    contact,
    timestamp: new Date().toISOString()
  };
  data.push(newEntry);

  // Write back to file
  try {
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
    res.json({ success: true, message: 'Data stored successfully!' });
  } catch (error) {
    console.error('Error writing to data file:', error);
    res.status(500).json({ success: false, message: 'Failed to store data.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});