-- pdf werkbank: angebote online annehmen (ab version 2.3)
-- einmal im supabase-dashboard unter "sql editor" ausführen. kann gefahrlos mehrfach ausgeführt werden.

create table if not exists public.wb_offers (
  id           uuid primary key default gen_random_uuid(),
  owner        uuid not null default auth.uid() references auth.users (id) on delete cascade,
  token        text not null,
  no           text not null,
  customer     text not null default '',
  total        numeric not null default 0,
  valid_until  text not null default '',
  sender       text not null default '',
  pdf          text not null default '',
  status       text not null default 'open' check (status in ('open', 'accepted', 'declined')),
  answer_name  text,
  answer_note  text,
  answered_at  timestamptz,
  created_at   timestamptz not null default now()
);
create index if not exists wb_offers_owner on public.wb_offers (owner, created_at desc);
alter table public.wb_offers enable row level security;

drop policy if exists "wb_offers owner" on public.wb_offers;
create policy "wb_offers owner" on public.wb_offers
  for all to authenticated
  using (owner = auth.uid())
  with check (owner = auth.uid());

-- kunde liest das angebot per link (ohne konto, nur mit id und geheimem token)
create or replace function public.wb_offer_get(p_id uuid, p_token text)
returns jsonb
language sql
security definer
set search_path = public
as $$
  select jsonb_build_object('no', no, 'customer', customer, 'total', total, 'valid_until', valid_until, 'sender', sender,
                            'pdf', pdf, 'status', status, 'answered_at', answered_at)
  from public.wb_offers
  where id = p_id and token = p_token;
$$;

-- kunde nimmt an oder lehnt ab (nur einmal, solange das angebot offen ist)
create or replace function public.wb_offer_answer(p_id uuid, p_token text, p_accept boolean, p_name text, p_note text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare r public.wb_offers;
begin
  if coalesce(length(trim(p_name)), 0) < 2 then raise exception 'name fehlt'; end if;
  update public.wb_offers
     set status = case when p_accept then 'accepted' else 'declined' end,
         answer_name = left(trim(p_name), 120), answer_note = left(coalesce(p_note, ''), 1000), answered_at = now()
   where id = p_id and token = p_token and status = 'open'
  returning * into r;
  if r.id is null then raise exception 'angebot nicht gefunden oder schon beantwortet'; end if;
  return jsonb_build_object('status', r.status, 'answered_at', r.answered_at);
end;
$$;

revoke all on function public.wb_offer_get(uuid, text) from public;
revoke all on function public.wb_offer_answer(uuid, text, boolean, text, text) from public;
grant execute on function public.wb_offer_get(uuid, text) to anon, authenticated;
grant execute on function public.wb_offer_answer(uuid, text, boolean, text, text) to anon, authenticated;
