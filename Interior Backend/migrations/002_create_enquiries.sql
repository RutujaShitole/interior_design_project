-- Migration: 002_create_enquiries.sql
-- Creates the enquiries table for contact form submissions

DROP TABLE IF EXISTS enquiries;

CREATE TABLE enquiries (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  project_type VARCHAR(100) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'Pending', -- 'Pending', 'Reviewed', 'Approved'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index on status for faster filtering
CREATE INDEX idx_enquiries_status ON enquiries(status);

-- Index on created_at for sorting
CREATE INDEX idx_enquiries_created_at ON enquiries(created_at DESC);
