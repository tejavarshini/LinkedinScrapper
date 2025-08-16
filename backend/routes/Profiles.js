const express = require('express');
const router = express.Router();
const Profile = require('../models/Profile');

// GET all profiles (JSON)
router.get('/', async (req, res) => {
  try {
    const profiles = await Profile.findAll();
    res.json(profiles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET profiles as HTML table
router.get('/html', async (req, res) => {
  try {
    const profiles = await Profile.findAll();
    let html = `
      <h1>Profiles List</h1>
      <table border="1">
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>URL</th>
          <th>About</th>
          <th>Bio Line</th>
          <th>Location</th>
          <th>Followers</th>
          <th>Connections</th>
        </tr>
    `;
    profiles.forEach(p => {
      html += `
        <tr>
          <td>${p.id}</td>
          <td>${p.name || ''}</td>
          <td><a href="${p.url}" target="_blank">${p.url}</a></td>
          <td>${p.bio || ''}</td>
          <td>${p.bioLine || ''}</td>
          <td>${p.location || ''}</td>
          <td>${p.followerCount || ''}</td>
          <td>${p.connectionCount || ''}</td>
        </tr>
      `;
    });
    html += '</table>';
    res.send(html);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// CREATE or UPDATE profile (Upsert)
router.post('/', async (req, res) => {
  try {
    await Profile.upsert({
      name: req.body.name,
      url: req.body.url,
      bio: req.body.bio,
      bioLine: req.body.bioLine,
      location: req.body.location,
      followerCount: req.body.followerCount,
      connectionCount: req.body.connectionCount
    });
    res.sendStatus(200);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
