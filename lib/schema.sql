-- Smart Campus Navigator — Yarmouk University
-- Relational schema for the wayfinding prototype.
-- Required columns from the brief are included.
-- Extra columns support routes, categories, and contact details.

CREATE TABLE buildings (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  location TEXT NOT NULL,
  category TEXT NOT NULL,
  floors INTEGER NOT NULL,
  hours TEXT NOT NULL,
  map_x REAL NOT NULL,
  map_y REAL NOT NULL,
  sign_code TEXT NOT NULL,
  short_code TEXT NOT NULL,
  route_points TEXT NOT NULL
);
-- buildings.category: faculty | administration | library | cafeteria | parking | student-center | health | academic

CREATE TABLE classrooms (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  building_id TEXT NOT NULL REFERENCES buildings(id),
  floor INTEGER NOT NULL,
  capacity INTEGER NOT NULL
);

CREATE TABLE classroom_steps (
  id INTEGER PRIMARY KEY,
  classroom_id TEXT NOT NULL REFERENCES classrooms(id),
  step_order INTEGER NOT NULL,
  instruction TEXT NOT NULL
);

CREATE TABLE services (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  office_location TEXT NOT NULL,
  hours TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL
);

CREATE TABLE faqs (
  id TEXT PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT NOT NULL
);

CREATE TABLE events (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  location TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('workshop', 'university', 'club', 'deadline'))
);

CREATE INDEX idx_classrooms_building ON classrooms(building_id);
CREATE INDEX idx_classrooms_code ON classrooms(code);
CREATE INDEX idx_events_date ON events(date);
