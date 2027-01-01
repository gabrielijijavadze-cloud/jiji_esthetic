create table if not exists public.booking_schedule (
  day date primary key,
  is_closed boolean not null default false,
  shift_end time without time zone
);

alter table public.booking_schedule enable row level security;

revoke all on table public.booking_schedule from public, anon, authenticated;
grant select, insert, update, delete on table public.booking_schedule to service_role;

create or replace function public.booking_schedule_for_day(d date)
returns table (is_closed boolean, shift_end text)
language sql
stable
security definer
set search_path = ''
as $$
  select
    schedule.is_closed,
    to_char(schedule.shift_end, 'HH24:MI')
  from public.booking_schedule as schedule
  where schedule.day = $1;
$$;

revoke all on function public.booking_schedule_for_day(date) from public, anon, authenticated;
grant execute on function public.booking_schedule_for_day(date) to anon;