-- A2Z হিসাব খাতা v1.5 : Supabase ডাটাবেস সেটআপ (SQL Editor-এ পুরোটা একবার চালান)

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  mobile text not null,
  name text not null default '',
  role text not null default 'user' check (role in ('user','admin')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create table public.books (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  data jsonb not null,
  rev integer not null default 1,
  updated_at timestamptz not null default now()
);
create table public.app_settings (
  id integer primary key default 1 check (id = 1),
  notice text not null default ''
);
insert into public.app_settings (id) values (1);

-- নতুন ইউজার হলে প্রোফাইল তৈরি (role সবসময় 'user')
create function public.new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, mobile, name)
  values (new.id, split_part(new.email, '@', 1), left(coalesce(new.raw_user_meta_data->>'name', ''), 60));
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.new_user();

create function public.is_active() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.profiles where id = auth.uid() and active) $$;

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.profiles where id = auth.uid() and active and role = 'admin') $$;

alter table public.profiles enable row level security;
alter table public.books enable row level security;
alter table public.app_settings enable row level security;

create policy profiles_read on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_admin());
create policy books_read on public.books for select to authenticated
  using (user_id = auth.uid() and public.is_active());
create policy settings_read on public.app_settings for select to authenticated using (true);
create policy settings_write on public.app_settings for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- হিসাব সেভ: অন্য ডিভাইস আগে বদলালে -1 ফেরত দেয়
create function public.save_book(p_data jsonb, p_rev integer) returns integer
language plpgsql security definer set search_path = '' as $$
declare n integer;
begin
  if not public.is_active() then raise exception 'blocked'; end if;
  if p_rev = 0 then
    insert into public.books (user_id, data) values (auth.uid(), p_data)
    on conflict (user_id) do nothing returning rev into n;
  else
    update public.books set data = p_data, rev = rev + 1, updated_at = now()
    where user_id = auth.uid() and rev = p_rev returning rev into n;
  end if;
  return coalesce(n, -1);
end $$;

-- অ্যাডমিন: ইউজার তালিকা (কারও লেনদেনের বিস্তারিত দেখায় না)
create function public.admin_users()
returns table (id uuid, mobile text, name text, role text, active boolean, created_at timestamptz, ledgers integer)
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not admin'; end if;
  return query select p.id, p.mobile, p.name, p.role, p.active, p.created_at,
    coalesce(jsonb_array_length(b.data->'p'), 0)
    from public.profiles p left join public.books b on b.user_id = p.id
    order by p.created_at;
end $$;

create function public.admin_set_active(p_user uuid, p_active boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not admin'; end if;
  if p_user = auth.uid() then raise exception 'self'; end if;
  update public.profiles set active = p_active where id = p_user;
end $$;

create function public.admin_reset_password(p_user uuid, p_password text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not admin'; end if;
  if length(p_password) < 6 then raise exception 'short password'; end if;
  update auth.users set encrypted_password = extensions.crypt(p_password, extensions.gen_salt('bf')),
    updated_at = now() where id = p_user;
  delete from auth.sessions where user_id = p_user;
end $$;

revoke execute on function public.save_book(jsonb, integer), public.admin_users(),
  public.admin_set_active(uuid, boolean), public.admin_reset_password(uuid, text) from public, anon;
grant execute on function public.save_book(jsonb, integer), public.admin_users(),
  public.admin_set_active(uuid, boolean), public.admin_reset_password(uuid, text) to authenticated;

-- ====== অ্যাপে নিজের অ্যাকাউন্ট খোলার পর, নিচের লাইনে নিজের নম্বর দিয়ে আলাদা করে চালান ======
-- update public.profiles set role = 'admin' where mobile = '01XXXXXXXXX';
