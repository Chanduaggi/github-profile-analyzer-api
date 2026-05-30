CREATE DATABASE github_analyzer;

USE github_analyzer;

CREATE TABLE github_profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100),
  name VARCHAR(150),
  public_repos INT,
  followers INT,
  following INT,
  profile_url TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
