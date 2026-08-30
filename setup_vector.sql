-- 1. Enable pgvector extension
CREATE EXTENSION IF NOT EXISTS vector;

-- 2. Create vector embedding table for cars
CREATE TABLE IF NOT EXISTS atta_car_embeddings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  car_id UUID NOT NULL REFERENCES atta_cars(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  embedding vector(1536) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Create unique constraint on car_id so each car has 1 active embedding record
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'atta_car_embeddings_car_id_key'
  ) THEN
    ALTER TABLE atta_car_embeddings ADD CONSTRAINT atta_car_embeddings_car_id_key UNIQUE (car_id);
  END IF;
END $$;

-- 4. Create index for fast cosine distance vector search
CREATE INDEX IF NOT EXISTS atta_car_embeddings_vec_idx 
ON atta_car_embeddings 
USING ivfflat (embedding vector_cosine_ops)
WITH (lists = 10);
