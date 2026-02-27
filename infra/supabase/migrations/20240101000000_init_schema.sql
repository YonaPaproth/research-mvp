-- Initial Migration for Investigative Journalism Data App

-- Setup extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "vector";

-- Tables
CREATE TABLE ingestion_runs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    source_file VARCHAR NOT NULL,
    status VARCHAR DEFAULT 'IN_PROGRESS',
    started_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ
);

CREATE TABLE entities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR NOT NULL,
    type VARCHAR NOT NULL CHECK (type IN ('PERSON', 'ORGANIZATION', 'UNKNOWN')),
    origin_country VARCHAR(2),
    ingestion_run_id UUID REFERENCES ingestion_runs(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE identifiers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    entity_id UUID NOT NULL REFERENCES entities(id) ON DELETE CASCADE,
    type VARCHAR NOT NULL, -- e.g., 'LEI', 'REGISTRATION_NUMBER'
    value VARCHAR NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE relationships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    from_entity_id UUID NOT NULL REFERENCES entities(id) ON DELETE CASCADE,
    to_entity_id UUID NOT NULL REFERENCES entities(id) ON DELETE CASCADE,
    type VARCHAR NOT NULL CHECK (type IN ('OWNER', 'DIRECTOR', 'CONTROLLER', 'OTHER')),
    percentage NUMERIC, -- Only relevant for ownership/control
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE sanctions_entries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    original_id VARCHAR, -- ID from the source dataset
    name VARCHAR NOT NULL,
    aliases JSONB,
    birth_date DATE,
    nationality VARCHAR(2),
    list_source VARCHAR NOT NULL,
    dataset_id VARCHAR,
    ingestion_run_id UUID REFERENCES ingestion_runs(id),
    embedding vector(1536), -- Assuming OpenAI dimension
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE matches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    entity_id UUID NOT NULL REFERENCES entities(id) ON DELETE CASCADE,
    sanctions_entry_id UUID NOT NULL REFERENCES sanctions_entries(id) ON DELETE CASCADE,
    score NUMERIC NOT NULL,
    method VARCHAR NOT NULL, -- e.g., 'EXACT_NAME', 'VECTOR_SIMILARITY'
    review_state VARCHAR NOT NULL DEFAULT 'NEEDS_REVIEW' CHECK (review_state IN ('NEEDS_REVIEW', 'CONFIRMED', 'REJECTED')),
    review_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(entity_id, sanctions_entry_id)
);

CREATE TABLE evidence (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    object_id UUID NOT NULL, -- Polimorphic ID (entity_id, match_id, relationship_id)
    object_type VARCHAR NOT NULL CHECK (object_type IN ('ENTITY', 'MATCH', 'RELATIONSHIP', 'SANCTIONS_ENTRY')),
    source_uri VARCHAR NOT NULL,
    source_type VARCHAR NOT NULL,
    hash VARCHAR,
    ingestion_root_id UUID REFERENCES ingestion_runs(id),
    ingested_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indices for performance
CREATE INDEX idx_entities_name ON entities(name);
CREATE INDEX idx_identifiers_value ON identifiers(value);
CREATE INDEX idx_sanctions_entries_name ON sanctions_entries(name);
CREATE INDEX idx_matches_entity_id ON matches(entity_id);
CREATE INDEX idx_matches_sanctions_entry_id ON matches(sanctions_entry_id);
CREATE INDEX idx_evidence_object_id ON evidence(object_id);
