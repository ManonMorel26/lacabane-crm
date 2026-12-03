-- =========================================================
-- La Cabane – CRM : base de données de la web app (Supabase)
-- À coller une seule fois dans Supabase → SQL Editor → Run.
-- =========================================================

-- 1) Les personnes autorisées (remplacez les e-mails si besoin)
create table if not exists public.crm_membres (
  email text primary key,
  agent text not null check (agent in ('Manon','Nathalie'))
);
insert into public.crm_membres (email, agent) values
  ('manon.morel02@gmail.com', 'Manon'),
  ('nathaliechaudetmorel@gmail.com', 'Nathalie')
on conflict (email) do update set agent = excluded.agent;

create or replace function public.crm_est_membre() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.crm_membres m where lower(m.email) = lower(auth.jwt() ->> 'email'));
$$;

alter table public.crm_membres enable row level security;
drop policy if exists "membres lisent membres" on public.crm_membres;
create policy "membres lisent membres" on public.crm_membres for select to authenticated using (public.crm_est_membre());

-- 2) Toutes les données du CRM (une ligne par fiche : contact, bien, mandat…)
create table if not exists public.crm_docs (
  col text not null,
  id text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by text,
  primary key (col, id)
);
alter table public.crm_docs replica identity full;
alter table public.crm_docs enable row level security;
drop policy if exists "membres lisent" on public.crm_docs;
drop policy if exists "membres écrivent" on public.crm_docs;
drop policy if exists "membres modifient" on public.crm_docs;
drop policy if exists "membres suppriment" on public.crm_docs;
create policy "membres lisent" on public.crm_docs for select to authenticated using (public.crm_est_membre());
create policy "membres écrivent" on public.crm_docs for insert to authenticated with check (public.crm_est_membre());
create policy "membres modifient" on public.crm_docs for update to authenticated using (public.crm_est_membre()) with check (public.crm_est_membre());
create policy "membres suppriment" on public.crm_docs for delete to authenticated using (public.crm_est_membre());

-- mises à jour en direct entre Manon et Nathalie
do $$ begin
  alter publication supabase_realtime add table public.crm_docs;
exception when duplicate_object then null; end $$;

-- 3) Les fichiers (photos, mandats, diagnostics…) : espace privé « crm »
insert into storage.buckets (id, name, public) values ('crm', 'crm', false)
on conflict (id) do nothing;
drop policy if exists "crm lire" on storage.objects;
drop policy if exists "crm ajouter" on storage.objects;
drop policy if exists "crm modifier" on storage.objects;
drop policy if exists "crm supprimer" on storage.objects;
create policy "crm lire" on storage.objects for select to authenticated using (bucket_id = 'crm' and public.crm_est_membre());
create policy "crm ajouter" on storage.objects for insert to authenticated with check (bucket_id = 'crm' and public.crm_est_membre());
create policy "crm modifier" on storage.objects for update to authenticated using (bucket_id = 'crm' and public.crm_est_membre());
create policy "crm supprimer" on storage.objects for delete to authenticated using (bucket_id = 'crm' and public.crm_est_membre());
