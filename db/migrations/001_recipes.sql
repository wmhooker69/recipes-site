CREATE TABLE recipes (
  id                 bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug               text NOT NULL UNIQUE,
  title              text NOT NULL,
  published_on       date NOT NULL,
  total_time_minutes integer NOT NULL CHECK (total_time_minutes BETWEEN 1 AND 30),
  servings           integer NOT NULL CHECK (servings > 0),
  cuisine            text NOT NULL CHECK (cuisine IN
    ('italian', 'mexican', 'asian', 'american', 'mediterranean', 'indian')),
  description        text NOT NULL CHECK (char_length(description) <= 200),
  notes              text -- body text that is not under an Ingredients or Steps heading
);

CREATE TABLE recipe_ingredients (
  recipe_id bigint NOT NULL REFERENCES recipes (id) ON DELETE CASCADE,
  position  integer NOT NULL CHECK (position > 0),
  text      text NOT NULL,
  PRIMARY KEY (recipe_id, position)
);

CREATE TABLE recipe_steps (
  recipe_id bigint NOT NULL REFERENCES recipes (id) ON DELETE CASCADE,
  position  integer NOT NULL CHECK (position > 0),
  text      text NOT NULL,
  PRIMARY KEY (recipe_id, position)
);
