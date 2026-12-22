-- =====================================================================
-- PM SHRI Govt. HSS, Gumma — website database setup (run ONCE)
-- Supabase → SQL Editor → New query → paste everything → Run
-- =====================================================================

-- 1) Who may edit the website (add staff e-mails here later too)
create table if not exists public.app_admins (
  email text primary key,
  name  text,
  added_at timestamptz default now()
);

create or replace function public.is_school_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.app_admins where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

-- 2) Content tables
create table if not exists public.notices (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  tag text default 'Notice',
  heading text,
  title text not null,
  summary text,
  subject text,
  body text,
  signed_by text,
  attachment_url text,
  table_data jsonb,
  is_new boolean default true,
  popup boolean default false,
  popup_until date,
  visible boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  updated_by text
);

create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  src text not null,
  caption text,
  size text default '',
  sort int default 100,
  visible boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.staff (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  designation text,
  subject text,
  sort int default 100,
  created_at timestamptz default now()
);

-- 3) Security: everyone can READ; only listed admins can change
alter table public.app_admins enable row level security;
alter table public.notices    enable row level security;
alter table public.gallery    enable row level security;
alter table public.staff      enable row level security;

drop policy if exists "admins read admins" on public.app_admins;
create policy "admins read admins" on public.app_admins for select to authenticated using (public.is_school_admin());

drop policy if exists "public read notices" on public.notices;
create policy "public read notices" on public.notices for select using (visible or public.is_school_admin());
drop policy if exists "admins write notices" on public.notices;
create policy "admins write notices" on public.notices for all to authenticated using (public.is_school_admin()) with check (public.is_school_admin());

drop policy if exists "public read gallery" on public.gallery;
create policy "public read gallery" on public.gallery for select using (visible or public.is_school_admin());
drop policy if exists "admins write gallery" on public.gallery;
create policy "admins write gallery" on public.gallery for all to authenticated using (public.is_school_admin()) with check (public.is_school_admin());

drop policy if exists "public read staff" on public.staff;
create policy "public read staff" on public.staff for select using (true);
drop policy if exists "admins write staff" on public.staff;
create policy "admins write staff" on public.staff for all to authenticated using (public.is_school_admin()) with check (public.is_school_admin());

-- 4) Storage for uploaded photos and PDF notices (public to view, admins to upload)
insert into storage.buckets (id, name, public, file_size_limit)
values ('media', 'media', true, 10485760)
on conflict (id) do nothing;

drop policy if exists "admins upload media" on storage.objects;
create policy "admins upload media" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_school_admin());
drop policy if exists "admins update media" on storage.objects;
create policy "admins update media" on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_school_admin());
drop policy if exists "admins delete media" on storage.objects;
create policy "admins delete media" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_school_admin());

-- 5) Current website content (only inserted if the tables are empty)
do $seed$ begin
if not exists (select 1 from public.notices) and not exists (select 1 from public.gallery) then
  insert into public.notices (date, tag, heading, title, summary, subject, body, signed_by, table_data, is_new, popup, popup_until) values
  ($q$2026-12-21$q$, $q$Holiday$q$, null, $q$Christmas Holidays from 22.12.2026 to 31.12.2026 — Classes I to X suspended; Classes XI & XII continue$q$, $q$Christmas Holidays (with Visitor's Holiday on 22.12.2026) from 22.12.2026 to 31.12.2026. Classes I–X suspended; Classes XI and XII continue as per timetable.$q$, $q$Declaration of Christmas Holidays from 22.12.2026 to 31.12.2026 and suspension of classes for Classes I to X – Reg.$q$, $q$In pursuance of the Office Order No. 7387 dated 21.12.2026 issued by the District Education Officer, Gajapati, regarding prefixing of Visitor's Holiday with Christmas Holidays, it is hereby notified to all concerned that the scheduled Christmas Holidays from *23.12.2026 to 31.12.2026* shall be prefixed with one Visitor's Holiday on *22.12.2026*, as the said Visitor's Holiday has not been availed during the current calendar year.
  
  Accordingly, the Christmas Holidays shall be observed from *22nd December 2026 to 31st December 2026*.
  
  The following instructions are hereby issued for strict compliance:
  
  1. *Classes I to X:* All regular classes for students of Classes I to X shall remain suspended from 22.12.2026 to 31.12.2026 on account of the Christmas Holidays.
  
  2. *Classes XI and XII:* Higher Secondary classes (Classes XI and XII) shall continue as per their prescribed timetable and academic schedule. The students and concerned teachers must attend classes accordingly.
  
  3. *Government and Official Duties:* All teaching and non-teaching staff are hereby instructed that, during the above holiday period, if any Government duty, Census-related duty, official training, emergency work or any other urgent Government assignment is entrusted to them by the Government or competent higher authorities, they must attend and discharge the assigned responsibilities without fail, as per the instructions issued from time to time.
  
  4. *Communication and Availability:* All staff members must remain in regular contact with the Headmaster/competent higher authorities and remain available for any official communication or instructions regarding Government work or other urgent official assignments during the holiday period.
  
  All concerned are directed to take note of the above instructions and ensure strict compliance.$q$, $q$*By Order of the Headmaster-cum-Principal*
  
  *A. Ravi Kumar*
  Principal-cum-Headmaster
  PM SHRI Government Higher Secondary School, Gumma
  Gajapati, Odisha$q$, null, true, true, $q$2026-12-31$q$),
  ($q$2026-12-21$q$, $q$Exam$q$, $q$NOTICE$q$, $q$Class XII (Arts) Internal Examination 2026 — 22.12.2026 to 24.12.2026 (two shifts daily)$q$, $q$Internal Examination 2026 for Class XII (Arts) from 22/12/2026 to 24/12/2026 on the school premises, in two shifts each day. See the full timetable.$q$, $q$Internal Examination 2026 – Class XII (Arts)$q$, $q$All students of *Class XII (Arts)* are informed that the *Internal Examination 2026* will be held from *22/12/2026 to 24/12/2026* on the school premises. Exams will be held in *two shifts* each day, as per the timetable below.$q$, $q$*Principal-cum-Headmaster*
  PM SHRI Government Higher Secondary School, Gumma$q$, $q${"head":["Date","Day","Morning Shift<br>(10:20 AM – 11:05 AM)","Afternoon Shift<br>(12:00 PM – 12:45 PM)"],"rows":[["22/12/2026","Tuesday","MIL (Odia)","History"],["23/12/2026","Wednesday","English","Political Science"],["24/12/2026","Thursday","Economics","Optional Odia"]]}$q$::jsonb, true, false, null),
  ($q$2026-12-21$q$, $q$Teachers$q$, $q$IMPORTANT INSTRUCTION TO ALL CONCERNED TEACHERS$q$, $q$PRAYAS Special Classes for Class X to be held daily from 21.12.2026 — instruction to all concerned teachers$q$, $q$All concerned subject teachers must conduct the PRAYAS Special Classes for Class X daily as per the approved weekly timetable, with immediate effect from 21.12.2026.$q$, $q$Strict Compliance with the Scheduled PRAYAS Special Classes for Class X with Immediate Effect.$q$, $q$All the concerned subject teachers are hereby instructed to conduct the *PRAYAS Special Classes for Class X* regularly on a daily basis, strictly as per the approved weekly timetable and schedule, with immediate effect, i.e., *from today onwards (21.12.2026)*.
  
  All teachers assigned to the respective subjects must ensure that the scheduled classes are conducted without fail, maintain punctuality, and provide effective academic guidance and examination-oriented preparation to the students for the forthcoming Annual HSC Board Examination.
  
  No scheduled class shall be cancelled or left unattended without prior permission from the undersigned.
  
  *Strict compliance is expected from all concerned teachers.*$q$, $q$*Principal-cum-Headmaster*
  PM SHRI Government Higher Secondary School, Gumma$q$, null, true, false, null),
  ($q$2026-12-21$q$, $q$General$q$, null, $q$Our school website is now live$q$, $q$Our school now has its own website. Notices and events will be posted here.$q$, null, null, null, null, false, false, null);
  
  insert into public.gallery (src, caption, size, sort) values
  ($q$images/main-building.jpg$q$, $q$Main school building$q$, $q$wide$q$, 1),
  ($q$images/scouts.jpg$q$, $q$Scouts on Independence Day$q$, $q$tall$q$, 2),
  ($q$images/campus-garden.jpg$q$, $q$School garden and campus$q$, null, 3),
  ($q$images/assembly.jpg$q$, $q$Students at the school assembly$q$, $q$wide$q$, 4),
  ($q$images/sports-kabaddi.jpg$q$, $q$Kabaddi match on the school ground$q$, null, 5),
  ($q$images/campus-playground.jpg$q$, $q$Evening games on the playground$q$, $q$wide$q$, 6),
  ($q$images/main-gate.jpg$q$, $q$School main gate$q$, $q$wide$q$, 7);
  
  insert into public.staff (name, designation, subject, sort) values
  ($q$Ampolu Ravi Kumar$q$, $q$Principal-cum-Headmaster$q$, $q$M.Sc., B.Ed., M.A. (Education), M.Sc. (Psychology)$q$, 1),
  ($q$Rakesh Kumar Panda$q$, $q$Robotic Trainer$q$, $q$Robotics$q$, 2);
end if;
end $seed$;

-- 6) ADMIN E-MAILS — change these to the real e-mails of staff who may edit the website.
--    Then create the same users in Supabase → Authentication → Users → "Add user".
insert into public.app_admins (email, name) values
  ('CHANGE-ME@example.com', 'Rakesh Kumar Panda')
on conflict (email) do nothing;
