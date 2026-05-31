-- ============================================================
-- ATIOS — Database Initialization
-- Run on first startup via Docker entrypoint
-- ============================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";   -- Trigram index for text search
CREATE EXTENSION IF NOT EXISTS "btree_gist"; -- GiST index support

-- Create schemas for domain separation
CREATE SCHEMA IF NOT EXISTS market;
CREATE SCHEMA IF NOT EXISTS trading;
CREATE SCHEMA IF NOT EXISTS analytics;
CREATE SCHEMA IF NOT EXISTS audit;
CREATE SCHEMA IF NOT EXISTS system;

-- Grant permissions
GRANT ALL ON SCHEMA market TO atios;
GRANT ALL ON SCHEMA trading TO atios;
GRANT ALL ON SCHEMA analytics TO atios;
GRANT ALL ON SCHEMA audit TO atios;
GRANT ALL ON SCHEMA system TO atios;

-- Log initialization
DO $$
BEGIN
  RAISE NOTICE 'ATIOS database initialized successfully at %', NOW();
END $$;
