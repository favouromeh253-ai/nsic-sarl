-- ===========================================================================
-- 0002 — Media library and product imagery
--
-- Replaces the unused `product_images` placeholder with a real media library:
-- one row per uploaded asset (never the bytes — those live in the storage
-- driver) and a join table that associates assets with products, including
-- which one is the primary image and in what order gallery images appear.
-- ===========================================================================

DROP TABLE IF EXISTS product_images;

CREATE TABLE media (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  storage_key    text NOT NULL UNIQUE,
  original_name  text NOT NULL,
  mime_type      text NOT NULL,
  byte_size      integer NOT NULL,
  width          integer,
  height         integer,
  alt_en         text NOT NULL DEFAULT '',
  alt_fr         text NOT NULL DEFAULT '',
  credit         text NOT NULL DEFAULT '',
  source_url     text,
  licence        text NOT NULL DEFAULT '',
  created_by     uuid REFERENCES admin_users (id) ON DELETE SET NULL,
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX media_created_at_idx ON media (created_at DESC);

CREATE TRIGGER media_set_updated_at
  BEFORE UPDATE ON media
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TABLE product_media (
  product_id uuid NOT NULL REFERENCES products (id) ON DELETE CASCADE,
  media_id   uuid NOT NULL REFERENCES media (id) ON DELETE RESTRICT,
  is_primary boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (product_id, media_id)
);

CREATE INDEX product_media_media_id_idx ON product_media (media_id);

-- At most one primary image per product.
CREATE UNIQUE INDEX product_media_one_primary_key
  ON product_media (product_id)
  WHERE is_primary;
