-- Migration: 004_create_leads.sql
-- Creates the leads table for Get Free Quote submissions

DROP TABLE IF EXISTS leads;

CREATE TABLE leads (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  city VARCHAR(100) NOT NULL,
  design_type VARCHAR(100) NOT NULL,
  configuration VARCHAR(100) NOT NULL,
  scope VARCHAR(100) NOT NULL,
  budget VARCHAR(100) NOT NULL,
  possession_month VARCHAR(50) NOT NULL,
  possession_year VARCHAR(50) NOT NULL,
  status VARCHAR(50) DEFAULT 'Pending', -- 'Pending', 'Reviewed', 'Approved'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index on status for faster filtering
CREATE INDEX idx_leads_status ON leads(status);

-- Index on created_at for sorting
CREATE INDEX idx_leads_created_at ON leads(created_at DESC);
