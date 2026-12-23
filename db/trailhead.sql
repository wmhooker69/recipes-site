-- Trailhead document search. Each row is one chunk of the four Trailhead documents and its
-- embedding from all-MiniLM-L6-v2 (384 numbers). scripts/load-trailhead.mjs runs this file.
-- 216 rows is small enough to compare against every row, so there is no vector index.

CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS trailhead_chunks (
  id        text PRIMARY KEY,      -- e.g. returns-shipping-policy-018
  source    text NOT NULL,         -- original file name
  section   text NOT NULL,         -- "Section > Subsection" inside that file
  part      text NOT NULL,         -- "2/3" when a section was split
  content   text NOT NULL,         -- the chunk text, starting with its "Document > Section" label
  embedding vector(384) NOT NULL
);

-- The development login (dev branch only) may read the table, nothing more. The dev branch's
-- default privileges hand dev_app write access to every new table, so take that back here.
DO $$
BEGIN
  IF EXISTS (SELECT FROM pg_roles WHERE rolname = 'dev_app') THEN
    REVOKE ALL ON trailhead_chunks FROM dev_app;
    GRANT SELECT ON trailhead_chunks TO dev_app;
  END IF;
END $$;
