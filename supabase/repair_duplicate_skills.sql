-- =====================================================================
-- Repair — remove duplicated skill rows
-- =====================================================================
-- Cause
--   seed.sql ends its skills insert with "on conflict do nothing", but the
--   skills table had no unique constraint on name, so the statement had no
--   conflict target and every run inserted the full catalogue again.
--   Three runs produced 81 rows from 27 unique skills, which the homepage
--   renders as three copies of every skill.
--
-- This script
--   1. adds the missing unique index on lower(name)
--   2. deletes duplicate rows, keeping the earliest of each name
--
-- Safe to run more than once.
-- =====================================================================

begin;

-- 1. Guard against future duplicates -----------------------------------
-- If duplicates already exist this will fail, so rows are de-duplicated first
-- below and the index created afterwards.

-- 2. Remove duplicates, keeping the oldest row per name -----------------
with ranked as (
  select
    id,
    row_number() over (
      partition by lower(name)
      order by created_at asc, id asc
    ) as position
  from public.skills
)
delete from public.skills
where id in (select id from ranked where position > 1);

-- 3. Add the unique index ---------------------------------------------
create unique index if not exists skills_name_unique on public.skills (lower(name));

commit;

-- Verify: should return one row per distinct skill name.
select count(*) as total_rows, count(distinct lower(name)) as distinct_names
from public.skills;

-- Expected: total_rows = distinct_names (27 on a fresh seed).
