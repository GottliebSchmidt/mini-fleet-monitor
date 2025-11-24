 -- таблица пользователей
CREATE TABLE IF NOT EXISTS users (
                                     id SERIAL PRIMARY KEY,
                                     email TEXT UNIQUE NOT NULL,
                                     password_hash TEXT NOT NULL,
                                     created_at TIMESTAMP DEFAULT NOW()
    );

-- password
INSERT INTO users (email, password_hash)
VALUES
('admin@test.com', '$2b$10$J9oh5Goey5TtLLMinnvTsucs9jOMN1yxT2wdW91wnQjitoaTRLFii')
    ON CONFLICT DO NOTHING;

-- table robots
CREATE TABLE IF NOT EXISTS robots (
                                      id SERIAL PRIMARY KEY,
                                      name TEXT NOT NULL,
                                      status TEXT DEFAULT 'idle',
                                      lat DOUBLE PRECISION,
                                      lon DOUBLE PRECISION,
                                      updated_at TIMESTAMP DEFAULT NOW()
    );

-- stellen zweite robots
INSERT INTO robots (name, status, lat, lon)
VALUES
('Robot A', 'idle', 48.137154, 11.576124),
('Robot B', 'moving', 52.520008, 13.404954)
    ON CONFLICT DO NOTHING;
