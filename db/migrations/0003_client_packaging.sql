-- ===========================================================================
-- 0003 — Client-confirmed packaging (Dec 2026 batch) + missing product
--
-- Every value below was supplied directly by the client. Weights and
-- quantities are reproduced exactly. Where the client gave a combined
-- packaging phrase ("Sac de 25 kg"), the separate `unit` column is cleared so
-- the public page does not print the weight twice.
-- ===========================================================================

-- One helper pattern: update every row with the slug (a few appear in two
-- categories, e.g. caustic soda and hydrogen peroxide).
UPDATE products SET packaging_fr = v.fr, packaging_en = v.en, unit = v.unit
FROM (VALUES
  ('citrate-de-sodium',             'Sac de 25 kg',                       '25 kg bag',                       NULL),
  ('bicarbonate-de-sodium',         'Sac de 25 kg',                       '25 kg bag',                       NULL),
  ('potassium-sorbate',             'Carton de 25 kg',                    '25 kg carton',                    NULL),
  ('acide-citrique',                'Sac de 25 kg',                       '25 kg bag',                       NULL),
  ('sucralose',                     'Carton de 25 kg',                    '25 kg carton',                    NULL),
  ('cetostearyl-alcohol-01618',     'Sac de 25 kg',                       '25 kg bag',                       NULL),
  ('soude-caustique-perlee',        'Sac de 25 kg',                       '25 kg bag',                       NULL),
  ('soude-caustique-ecailee',       'Sac de 25 kg',                       '25 kg bag',                       NULL),
  ('lessive-de-soude-25',           'Fût de 300 kg',                      '300 kg drum',                     NULL),
  ('lessive-de-soude-50',           'Fût de 300 kg',                      '300 kg drum',                     NULL),
  ('texapon',                       'Fût de 170 kg',                      '170 kg drum',                     NULL),
  ('edta',                          'Carton de 25 kg',                    '25 kg carton',                    NULL),
  ('acide-acetique-glacial',        'Bidon de 30 kg ou 40 kg',            '30 kg or 40 kg jerrycan',         NULL),
  ('acide-phosphorique-85',         'Bidon de 35 kg',                     '35 kg jerrycan',                  NULL),
  ('acide-phosphorique-85-food-grade', 'Bidon de 35 kg',                  '35 kg jerrycan',                  NULL),
  ('alcool-96',                     'Fût de 200 kg',                      '200 kg drum',                     NULL),
  ('ethanol',                       'Fût de 200 kg',                      '200 kg drum',                     NULL),
  ('alcool-a-bruler',               'Fût de 200 kg',                      '200 kg drum',                     NULL),
  ('methanol',                      'Fût de 200 kg',                      '200 kg drum',                     NULL),
  ('peroxyde-d-hydrogene-50',       'Bidon de 30 kg, 40 kg et 65 kg',     '30 kg, 40 kg and 65 kg jerrycan', NULL)
) AS v(slug, fr, en, unit)
WHERE products.slug = v.slug;

-- Synonym notes the client gave: alcohol 96° is ethanol, burning alcohol is
-- methanol. Recorded as descriptions rather than merging the rows.
UPDATE products
   SET description_fr = 'Alcool 96 % — également appelé éthanol.',
       description_en = '96% alcohol — also called ethanol.'
 WHERE slug = 'alcool-96'
   AND (description_fr = '' OR description_fr IS NULL);

UPDATE products
   SET description_fr = 'Alcool à brûler — également appelé méthanol.',
       description_en = 'Burning alcohol — also called methanol.'
 WHERE slug = 'alcool-a-bruler'
   AND (description_fr = '' OR description_fr IS NULL);

-- --- Missing product reported by the client: caustic soda flakes -----------
-- Mirrors "Soude caustique perlée", which sits in both Savonnerie and
-- Traitement des eaux.

INSERT INTO products
  (category_id, group_id, slug, name, packaging_fr, packaging_en, sort_order, is_published)
SELECT c.id, g.id, 'soude-caustique-ecailee', 'Soude caustique écaillée',
       'Sac de 25 kg', '25 kg bag', 90, true
  FROM categories c
  JOIN product_groups g ON g.category_id = c.id AND g.slug = 'bases-alcalins'
 WHERE c.slug = 'savonnerie'
ON CONFLICT (category_id, slug) DO NOTHING;

INSERT INTO products
  (category_id, group_id, slug, name, packaging_fr, packaging_en, sort_order, is_published)
SELECT c.id, g.id, 'soude-caustique-ecailee', 'Soude caustique écaillée',
       'Sac de 25 kg', '25 kg bag', 90, true
  FROM categories c
  JOIN product_groups g ON g.category_id = c.id AND g.slug = 'correction-du-ph'
 WHERE c.slug = 'traitement-eaux'
ON CONFLICT (category_id, slug) DO NOTHING;
