create table users (
  id uuid primary key,
  email text not null unique,
  password_hash text not null,
  name text not null,
  created_at timestamptz not null default now()
);

create table sessions (
  id uuid primary key,
  user_id uuid not null references users (id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index sessions_user_id_idx on sessions (user_id);
create index sessions_expires_at_idx on sessions (expires_at);

create table profiles (
  user_id uuid primary key references users (id) on delete cascade,
  name text not null
);

create table garage_cars (
  user_id uuid not null references users (id) on delete cascade,
  id text not null,
  catalog_id text not null,
  name text not null,
  manufacturer text not null default '',
  manufacturer_uncertain boolean not null default false,
  model text not null default '',
  year integer,
  class_ru text not null default '',
  nickname text not null default '',
  plate text not null default '',
  color text not null default '',
  location text not null default '',
  notes text not null default '',
  condition text not null default 'сток',
  stats jsonb not null,
  seats jsonb not null,
  tracker jsonb not null,
  sell_value jsonb not null,
  register_cost jsonb not null,
  added_at timestamptz,
  has_photo boolean not null default false,
  primary key (user_id, id)
);

create index garage_cars_user_added_idx on garage_cars (user_id, added_at desc);

create table garage_photos (
  user_id uuid not null,
  car_id text not null,
  jpeg bytea not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, car_id),
  foreign key (user_id, car_id) references garage_cars (user_id, id) on delete cascade
);
