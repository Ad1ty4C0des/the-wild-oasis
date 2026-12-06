-- Read-only visitor demo for The Wild Oasis
--
-- Run this once in the Supabase dashboard: SQL Editor > New query > paste > Run.
-- Before it: Authentication > Sign In / Providers > turn on "Allow anonymous sign-ins".
--
-- Visitors sign in anonymously, so their token carries is_anonymous = true.
-- These policies are RESTRICTIVE: they are added on top of your existing
-- policies and only take writes away from anonymous sessions. Staff accounts
-- and reads are not affected. Safe to run again: each policy is dropped first.
--
-- Policies only apply where row level security is on. Check first:
--   select relname, relrowsecurity from pg_class
--   where relname in ('cabins', 'bookings', 'guests', 'settings');
-- Any row showing false has RLS off, and needs it on (with a policy that
-- lets staff read and write) before these policies protect anything.

-- cabins
drop policy if exists "visitors cannot insert cabins" on public.cabins;
create policy "visitors cannot insert cabins" on public.cabins
  as restrictive for insert to authenticated
  with check ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true);

drop policy if exists "visitors cannot update cabins" on public.cabins;
create policy "visitors cannot update cabins" on public.cabins
  as restrictive for update to authenticated
  using ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true)
  with check ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true);

drop policy if exists "visitors cannot delete cabins" on public.cabins;
create policy "visitors cannot delete cabins" on public.cabins
  as restrictive for delete to authenticated
  using ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true);

-- bookings
drop policy if exists "visitors cannot insert bookings" on public.bookings;
create policy "visitors cannot insert bookings" on public.bookings
  as restrictive for insert to authenticated
  with check ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true);

drop policy if exists "visitors cannot update bookings" on public.bookings;
create policy "visitors cannot update bookings" on public.bookings
  as restrictive for update to authenticated
  using ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true)
  with check ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true);

drop policy if exists "visitors cannot delete bookings" on public.bookings;
create policy "visitors cannot delete bookings" on public.bookings
  as restrictive for delete to authenticated
  using ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true);

-- guests
drop policy if exists "visitors cannot insert guests" on public.guests;
create policy "visitors cannot insert guests" on public.guests
  as restrictive for insert to authenticated
  with check ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true);

drop policy if exists "visitors cannot update guests" on public.guests;
create policy "visitors cannot update guests" on public.guests
  as restrictive for update to authenticated
  using ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true)
  with check ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true);

drop policy if exists "visitors cannot delete guests" on public.guests;
create policy "visitors cannot delete guests" on public.guests
  as restrictive for delete to authenticated
  using ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true);

-- settings
drop policy if exists "visitors cannot insert settings" on public.settings;
create policy "visitors cannot insert settings" on public.settings
  as restrictive for insert to authenticated
  with check ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true);

drop policy if exists "visitors cannot update settings" on public.settings;
create policy "visitors cannot update settings" on public.settings
  as restrictive for update to authenticated
  using ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true)
  with check ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true);

drop policy if exists "visitors cannot delete settings" on public.settings;
create policy "visitors cannot delete settings" on public.settings
  as restrictive for delete to authenticated
  using ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true);

-- storage (cabin photos and avatars)

drop policy if exists "visitors cannot insert files" on storage.objects;
create policy "visitors cannot insert files" on storage.objects
  as restrictive for insert to authenticated
  with check ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true);

drop policy if exists "visitors cannot update files" on storage.objects;
create policy "visitors cannot update files" on storage.objects
  as restrictive for update to authenticated
  using ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true)
  with check ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true);

drop policy if exists "visitors cannot delete files" on storage.objects;
create policy "visitors cannot delete files" on storage.objects
  as restrictive for delete to authenticated
  using ((select (auth.jwt() ->> 'is_anonymous')::boolean) is not true);

-- Optional: every visit leaves an anonymous user behind. To clear out ones
-- older than a day, run this now and then (or schedule it with pg_cron):
--
-- delete from auth.users
-- where is_anonymous is true and created_at < now() - interval '1 day';
