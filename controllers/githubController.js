const axios = require("axios");
const db = require("../config/db");

exports.analyzeProfile = async (req, res) => {
  try {
    const { username } = req.params;

    const response = await axios.get(`https://api.github.com/users/${username}`);
    const data = response.data;

    const profile = {
      username: data.login,
      name: data.name,
      public_repos: data.public_repos,
      followers: data.followers,
      following: data.following,
      profile_url: data.html_url,
      avatar_url: data.avatar_url
    };

    const sql = `
      INSERT INTO github_profiles
      (username, name, public_repos, followers, following, profile_url, avatar_url)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql,
      [
        profile.username,
        profile.name,
        profile.public_repos,
        profile.followers,
        profile.following,
        profile.profile_url,
        profile.avatar_url
      ],
      (err, result) => {
        if (err) return res.status(500).json(err);
        res.status(201).json({
          message: "Profile analyzed and stored",
          profile
        });
      });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching GitHub profile",
      error: error.message
    });
  }
};

exports.getAllProfiles = (req, res) => {
  db.query("SELECT * FROM github_profiles", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

exports.getSingleProfile = (req, res) => {
  db.query(
    "SELECT * FROM github_profiles WHERE id = ?",
    [req.params.id],
    (err, results) => {
      if (err) return res.status(500).json(err);
      if (results.length === 0) {
        return res.status(404).json({ message: "Profile not found" });
      }
      res.json(results[0]);
    }
  );
};
