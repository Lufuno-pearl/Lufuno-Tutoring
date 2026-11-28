-- Extra subjects our tutors teach (besides Maths and Physical Sciences), with how many tutors teach each.
-- Includes every tutor, owners too. Safe to run more than once. Only subject names and counts are returned, never who teaches them.
create or replace function tutor_subject_counts() returns table(name text, tutors int)
language sql stable security definer set search_path = public as $$
  select min(trim(s)) as name, count(distinct p.id)::int as tutors
  from profiles p, unnest(coalesce(p.teaches, '{}')) as s
  where coalesce(p.role, '') <> 'student'
    and trim(s) <> ''
    and lower(trim(s)) not in ('mathematics', 'maths', 'math', 'physical sciences', 'physical science', 'physics')
  group by lower(trim(s))
  order by min(trim(s));
$$;
grant execute on function tutor_subject_counts() to authenticated;
