-- Keep-alive for the free plan: the supabase-reveil workflow calls POST /rest/v1/rpc/ping with the publishable key.
-- Returns a constant and reads no table, so it exposes nothing; only anon (and authenticated) may call it.
create or replace function public.ping() returns text language sql stable set search_path = '' as $$ select 'pong'::text $$;
revoke all on function public.ping() from public;
grant execute on function public.ping() to anon, authenticated;
