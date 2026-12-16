-- ===========================================================================
-- NSIC SARL — initial schema
--
-- Target: PostgreSQL 13+ (Neon / Supabase free tiers, or any Postgres).
-- `gen_random_uuid()` is core since PG13, so no extension is required.
--
-- Catalogue rows carry the client's own French source wording (name, group
-- heading). The English columns hold only what the client confirmed; the
-- website never invents a translation of a product name.
-- ===========================================================================

-- --- Shared: keep `updated_at` honest without application code -------------
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- --- Administrators --------------------------------------------------------

CREATE TABLE admin_users (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email          text NOT NULL,
  name           text NOT NULL DEFAULT '',
  password_hash  text NOT NULL,
  role           text NOT NULL DEFAULT 'staff' CHECK (role IN ('admin', 'staff')),
  is_active      boolean NOT NULL DEFAULT true,
  last_login_at  timestamptz,
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now()
);

-- Case-insensitive uniqueness without an extension.
CREATE UNIQUE INDEX admin_users_email_lower_key ON admin_users (lower(email));

CREATE TRIGGER admin_users_set_updated_at
  BEFORE UPDATE ON admin_users
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- --- Sessions --------------------------------------------------------------
-- Only a SHA-256 hash of the session token is stored; the raw token lives in
-- the visitor's cookie and nowhere else.

CREATE TABLE admin_sessions (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      uuid NOT NULL REFERENCES admin_users (id) ON DELETE CASCADE,
  token_hash   text NOT NULL UNIQUE,
  expires_at   timestamptz NOT NULL,
  created_at   timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  ip_hash      text,
  user_agent   text
);

CREATE INDEX admin_sessions_user_id_idx ON admin_sessions (user_id);
CREATE INDEX admin_sessions_expires_at_idx ON admin_sessions (expires_at);

-- --- Rate limiting ---------------------------------------------------------
-- Buckets are keyed by a hashed scope (route + client address) so no raw IP
-- is persisted.

CREATE TABLE rate_limit_buckets (
  bucket_key        text PRIMARY KEY,
  window_started_at timestamptz NOT NULL DEFAULT now(),
  hit_count         integer NOT NULL DEFAULT 0
);

-- --- Catalogue -------------------------------------------------------------

CREATE TABLE categories (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug           text NOT NULL UNIQUE,
  name_en        text NOT NULL,
  name_fr        text NOT NULL,
  description_en text NOT NULL DEFAULT '',
  description_fr text NOT NULL DEFAULT '',
  sort_order     integer NOT NULL DEFAULT 0,
  is_published   boolean NOT NULL DEFAULT true,
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER categories_set_updated_at
  BEFORE UPDATE ON categories
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TABLE product_groups (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id  uuid NOT NULL REFERENCES categories (id) ON DELETE RESTRICT,
  slug         text NOT NULL,
  name         text NOT NULL,
  sort_order   integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (category_id, slug)
);

CREATE INDEX product_groups_category_id_idx ON product_groups (category_id);

CREATE TRIGGER product_groups_set_updated_at
  BEFORE UPDATE ON product_groups
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TABLE products (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id    uuid NOT NULL REFERENCES categories (id) ON DELETE RESTRICT,
  group_id       uuid NOT NULL REFERENCES product_groups (id) ON DELETE RESTRICT,
  slug           text NOT NULL,
  name           text NOT NULL,
  description_en text NOT NULL DEFAULT '',
  description_fr text NOT NULL DEFAULT '',
  packaging_en   text,
  packaging_fr   text,
  unit           text,
  is_published   boolean NOT NULL DEFAULT true,
  sort_order     integer NOT NULL DEFAULT 0,
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now(),
  UNIQUE (category_id, slug)
);

CREATE INDEX products_category_id_idx ON products (category_id);
CREATE INDEX products_group_id_idx ON products (group_id);

CREATE TRIGGER products_set_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- --- Product images --------------------------------------------------------
-- `storage_key` points at the storage abstraction (see src/lib/storage).

CREATE TABLE product_images (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id  uuid NOT NULL REFERENCES products (id) ON DELETE CASCADE,
  storage_key text NOT NULL UNIQUE,
  mime_type   text NOT NULL,
  byte_size   integer NOT NULL,
  width       integer,
  height      integer,
  alt_en      text NOT NULL DEFAULT '',
  alt_fr      text NOT NULL DEFAULT '',
  sort_order  integer NOT NULL DEFAULT 0,
  is_primary  boolean NOT NULL DEFAULT false,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX product_images_product_id_idx ON product_images (product_id);

-- At most one primary image per product.
CREATE UNIQUE INDEX product_images_one_primary_key
  ON product_images (product_id)
  WHERE is_primary;

-- --- Enquiries and quotation requests --------------------------------------
-- One inbox, two kinds. Quotation-specific columns stay NULL for a plain
-- contact message. A submitted request is NOT a quotation: status tracks the
-- review, it never implies a quotation was issued.

CREATE TABLE enquiries (
  id                   uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind                 text NOT NULL CHECK (kind IN ('contact', 'quotation')),
  reference            text NOT NULL UNIQUE,
  full_name            text NOT NULL,
  company              text,
  email                text NOT NULL,
  phone                text,
  subject              text,
  message              text NOT NULL DEFAULT '',
  product_interest     text,
  quantity             text,
  packaging_preference text,
  locale               text NOT NULL CHECK (locale IN ('en', 'fr')),
  status               text NOT NULL DEFAULT 'new'
                       CHECK (status IN ('new', 'in_progress', 'responded', 'closed')),
  created_at           timestamptz NOT NULL DEFAULT now(),
  updated_at           timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX enquiries_kind_idx ON enquiries (kind);
CREATE INDEX enquiries_status_idx ON enquiries (status);
CREATE INDEX enquiries_created_at_idx ON enquiries (created_at DESC);

CREATE TRIGGER enquiries_set_updated_at
  BEFORE UPDATE ON enquiries
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TABLE enquiry_notes (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_id uuid NOT NULL REFERENCES enquiries (id) ON DELETE CASCADE,
  author_id  uuid REFERENCES admin_users (id) ON DELETE SET NULL,
  body       text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX enquiry_notes_enquiry_id_idx ON enquiry_notes (enquiry_id);

-- --- Documents -------------------------------------------------------------
-- Private by default: nothing is served publicly until `is_public` is set.

CREATE TABLE documents (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en    text NOT NULL,
  title_fr    text NOT NULL,
  storage_key text NOT NULL UNIQUE,
  mime_type   text NOT NULL,
  byte_size   integer NOT NULL,
  is_public   boolean NOT NULL DEFAULT false,
  product_id  uuid REFERENCES products (id) ON DELETE SET NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX documents_product_id_idx ON documents (product_id);

CREATE TRIGGER documents_set_updated_at
  BEFORE UPDATE ON documents
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- --- Administrative activity ----------------------------------------------

CREATE TABLE activity_log (
  id          bigserial PRIMARY KEY,
  actor_id    uuid REFERENCES admin_users (id) ON DELETE SET NULL,
  action      text NOT NULL,
  entity_type text NOT NULL,
  entity_id   text,
  detail      jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX activity_log_created_at_idx ON activity_log (created_at DESC);
