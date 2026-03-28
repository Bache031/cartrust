-- Mekka database schema
-- Run this in Supabase SQL Editor

-- Profiles (extends auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  name text not null,
  email text not null,
  phone text,
  role text not null default 'customer' check (role in ('customer', 'workshop', 'admin')),
  avatar_url text,
  email_notifications boolean default true,
  sms_notifications boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Workshops
create table public.workshops (
  id uuid default gen_random_uuid() primary key,
  owner_id uuid references public.profiles on delete cascade not null,
  name text not null,
  org_number text,
  company_type text,
  address text,
  zip_code text,
  city text,
  phone text,
  email text,
  contact_name text,
  services text[] default '{}',
  plan text default 'bas' check (plan in ('bas', 'pro', 'enterprise')),
  avg_rating numeric(2,1) default 0,
  total_bookings integer default 0,
  verified boolean default false,
  stripe_customer_id text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Vehicles
create table public.vehicles (
  id uuid default gen_random_uuid() primary key,
  owner_id uuid references public.profiles on delete set null,
  reg text not null,
  make text,
  model text,
  year integer,
  fuel text,
  color text,
  mileage integer,
  created_at timestamptz default now()
);

-- Service requests
create table public.service_requests (
  id uuid default gen_random_uuid() primary key,
  customer_id uuid references public.profiles on delete cascade not null,
  vehicle_id uuid references public.vehicles on delete set null,
  reg text,
  car_make text,
  car_model text,
  car_year integer,
  service_type text not null,
  description text,
  mileage text,
  preferred_date date,
  city text,
  pickup boolean default false,
  status text default 'open' check (status in ('open', 'quoted', 'booked', 'in_progress', 'completed', 'cancelled')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Quotes
create table public.quotes (
  id uuid default gen_random_uuid() primary key,
  request_id uuid references public.service_requests on delete cascade not null,
  workshop_id uuid references public.workshops on delete cascade not null,
  price integer not null,
  note text,
  availability text,
  valid_until timestamptz default (now() + interval '7 days'),
  status text default 'pending' check (status in ('pending', 'accepted', 'rejected', 'withdrawn')),
  created_at timestamptz default now()
);

-- Bookings
create table public.bookings (
  id uuid default gen_random_uuid() primary key,
  request_id uuid references public.service_requests on delete set null,
  quote_id uuid references public.quotes on delete set null,
  customer_id uuid references public.profiles on delete cascade not null,
  workshop_id uuid references public.workshops on delete cascade not null,
  reg text,
  car_info text,
  service_type text not null,
  price integer not null,
  booked_date date,
  status text default 'confirmed' check (status in ('confirmed', 'in_progress', 'ready', 'completed', 'cancelled')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Conversations
create table public.conversations (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now()
);

create table public.conversation_participants (
  conversation_id uuid references public.conversations on delete cascade,
  profile_id uuid references public.profiles on delete cascade,
  primary key (conversation_id, profile_id)
);

-- Messages
create table public.messages (
  id uuid default gen_random_uuid() primary key,
  conversation_id uuid references public.conversations on delete cascade not null,
  sender_id uuid references public.profiles on delete set null not null,
  content text not null,
  read_at timestamptz,
  created_at timestamptz default now()
);

-- Reviews
create table public.reviews (
  id uuid default gen_random_uuid() primary key,
  booking_id uuid references public.bookings on delete cascade not null,
  author_id uuid references public.profiles on delete cascade not null,
  workshop_id uuid references public.workshops on delete cascade not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  comment text,
  created_at timestamptz default now()
);

-- Indexes
create index idx_service_requests_customer on public.service_requests(customer_id);
create index idx_service_requests_status on public.service_requests(status);
create index idx_service_requests_city on public.service_requests(city);
create index idx_quotes_request on public.quotes(request_id);
create index idx_quotes_workshop on public.quotes(workshop_id);
create index idx_bookings_customer on public.bookings(customer_id);
create index idx_bookings_workshop on public.bookings(workshop_id);
create index idx_messages_conversation on public.messages(conversation_id);
create index idx_reviews_workshop on public.reviews(workshop_id);
create index idx_workshops_city on public.workshops(city);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.workshops enable row level security;
alter table public.vehicles enable row level security;
alter table public.service_requests enable row level security;
alter table public.quotes enable row level security;
alter table public.bookings enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_participants enable row level security;
alter table public.messages enable row level security;
alter table public.reviews enable row level security;

-- RLS Policies

-- Profiles: anyone can read, users can update their own
create policy "Profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

-- Workshops: anyone can read, owner can update
create policy "Workshops are viewable by everyone" on public.workshops for select using (true);
create policy "Workshop owner can update" on public.workshops for update using (auth.uid() = owner_id);
create policy "Workshop owner can insert" on public.workshops for insert with check (auth.uid() = owner_id);

-- Vehicles: owner can CRUD, others can read
create policy "Vehicles viewable by everyone" on public.vehicles for select using (true);
create policy "Vehicle owner can insert" on public.vehicles for insert with check (auth.uid() = owner_id);
create policy "Vehicle owner can update" on public.vehicles for update using (auth.uid() = owner_id);

-- Service requests: customer can CRUD own, workshops can read open ones
create policy "Customers see own requests" on public.service_requests for select using (auth.uid() = customer_id or status = 'open');
create policy "Customers create requests" on public.service_requests for insert with check (auth.uid() = customer_id);
create policy "Customers update own requests" on public.service_requests for update using (auth.uid() = customer_id);

-- Quotes: workshops create, customers read on their requests
create policy "View quotes" on public.quotes for select using (true);
create policy "Workshops create quotes" on public.quotes for insert with check (
  exists (select 1 from public.workshops where id = workshop_id and owner_id = auth.uid())
);
create policy "Workshops update own quotes" on public.quotes for update using (
  exists (select 1 from public.workshops where id = workshop_id and owner_id = auth.uid())
);

-- Bookings: participants can read
create policy "View own bookings" on public.bookings for select using (auth.uid() = customer_id or exists (select 1 from public.workshops where id = workshop_id and owner_id = auth.uid()));
create policy "Create bookings" on public.bookings for insert with check (auth.uid() = customer_id);
create policy "Update bookings" on public.bookings for update using (auth.uid() = customer_id or exists (select 1 from public.workshops where id = workshop_id and owner_id = auth.uid()));

-- Conversations & messages: participants only
create policy "View conversations" on public.conversations for select using (
  exists (select 1 from public.conversation_participants where conversation_id = id and profile_id = auth.uid())
);
create policy "Create conversations" on public.conversations for insert with check (true);

create policy "View participants" on public.conversation_participants for select using (
  exists (select 1 from public.conversation_participants cp where cp.conversation_id = conversation_id and cp.profile_id = auth.uid())
);
create policy "Add participants" on public.conversation_participants for insert with check (true);

create policy "View messages" on public.messages for select using (
  exists (select 1 from public.conversation_participants where conversation_id = messages.conversation_id and profile_id = auth.uid())
);
create policy "Send messages" on public.messages for insert with check (auth.uid() = sender_id);

-- Reviews: anyone can read, booking customer can create
create policy "View reviews" on public.reviews for select using (true);
create policy "Create reviews" on public.reviews for insert with check (auth.uid() = author_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', ''),
    new.email,
    coalesce(new.raw_user_meta_data->>'role', 'customer')
  );
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Enable realtime for messages
alter publication supabase_realtime add table public.messages;
