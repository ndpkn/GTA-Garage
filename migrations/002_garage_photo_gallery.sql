create table garage_photos_gallery (
  user_id uuid not null,
  car_id text not null,
  id text not null,
  jpeg bytea not null,
  sort_order integer not null default 0,
  is_cover boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, car_id, id),
  foreign key (user_id, car_id) references garage_cars (user_id, id) on delete cascade
);

insert into garage_photos_gallery (user_id, car_id, id, jpeg, sort_order, is_cover, updated_at)
select user_id, car_id, 'cover', jpeg, 0, true, updated_at
from garage_photos;

drop table garage_photos;

alter table garage_photos_gallery rename to garage_photos;

create index garage_photos_car_idx on garage_photos (user_id, car_id, sort_order);
