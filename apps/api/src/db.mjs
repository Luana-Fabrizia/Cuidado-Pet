import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

export function openDatabase(path) {
  if(path!==':memory:') mkdirSync(dirname(path), {recursive:true});
  const db=new DatabaseSync(path);
  db.exec(`PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('tutor','staff')));
    CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires_at INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS pets(id TEXT PRIMARY KEY, tutor_id TEXT NOT NULL REFERENCES users(id), name TEXT NOT NULL, species TEXT NOT NULL, size TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS services(id TEXT PRIMARY KEY, name TEXT NOT NULL, description TEXT NOT NULL, price_cents INTEGER NOT NULL CHECK(price_cents>=0), duration_minutes INTEGER NOT NULL CHECK(duration_minutes=60));
    CREATE TABLE IF NOT EXISTS appointments(id TEXT PRIMARY KEY, tutor_id TEXT NOT NULL REFERENCES users(id), pet_id TEXT NOT NULL REFERENCES pets(id), service_id TEXT NOT NULL REFERENCES services(id), starts_at TEXT NOT NULL UNIQUE, price_cents INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'scheduled' CHECK(status IN ('scheduled','in_progress','ready')), created_at TEXT NOT NULL);
    CREATE INDEX IF NOT EXISTS pets_tutor ON pets(tutor_id);
    CREATE INDEX IF NOT EXISTS appointments_tutor ON appointments(tutor_id, starts_at);
    CREATE INDEX IF NOT EXISTS sessions_expiry ON sessions(expires_at);`);
  const insert=db.prepare('INSERT OR IGNORE INTO services VALUES(?,?,?,?,?)');
  for(const row of [['banho','Banho','Um momento de cuidado e bem-estar.',6000,60],['tosa','Tosa','Conforto e um visual renovado.',8000,60],['consulta','Consulta','A saúde do seu pet em primeiro lugar.',15000,60]]) insert.run(...row);
  return db;
}
