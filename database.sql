
-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES (Anfitriones / Usuarios)
create table profiles (
  id uuid references auth.users not null primary key,
  updated_at timestamp with time zone,
  full_name text,
  avatar_url text,
  website text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Set up Row Level Security (RLS) for PROFILES
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on profiles for update
  using ( auth.uid() = id );

-- TRIGGER to automatically create profile on signup
-- This is a common pattern in Supabase
create or replace function public.handle_new_user() 
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- FUNDS (Fondos / Eventos)
create table funds (
  id uuid default uuid_generate_v4() primary key,
  creator_id uuid references profiles(id) not null,
  title text not null,
  category text,
  goal numeric default 0,
  raised numeric default 0,
  deadline date,
  description text,
  image_url text,
  location text,
  dress_code text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Set up RLS for FUNDS
alter table funds enable row level security;

create policy "Funds are viewable by everyone."
  on funds for select
  using ( true );

create policy "Users can create their own funds."
  on funds for insert
  with check ( auth.uid() = creator_id );

create policy "Users can update their own funds."
  on funds for update
  using ( auth.uid() = creator_id );


-- CONTRIBUTIONS (Donaciones / Donantes)
create table contributions (
  id uuid default uuid_generate_v4() primary key,
  fund_id uuid references funds(id) not null,
  donor_name text not null,
  donor_email text, -- Optional, for contact
  amount numeric not null,
  message text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Set up RLS for CONTRIBUTIONS
alter table contributions enable row level security;

create policy "Contributions are viewable by everyone."
  on contributions for select
  using ( true );

create policy "Anyone can insert contributions."
  on contributions for insert
  with check ( true );
