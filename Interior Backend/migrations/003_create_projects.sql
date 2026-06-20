CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  location VARCHAR(150) NOT NULL,
  sqft INT NOT NULL,
  timeline VARCHAR(50) NOT NULL,
  category VARCHAR(100) NOT NULL,
  image_url VARCHAR(255) NOT NULL, -- Holds the web URL of the uploaded image
  materials TEXT NOT NULL,         -- Stored as comma-separated or text description
  description TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
