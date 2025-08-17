USE intercollege;
GO

INSERT INTO Colleges(name) VALUES ('Demo College');

-- Passwords are hashed in tools/seed.js; this SQL seed only creates a default event and relies on seed.js for users.
INSERT INTO Events(name, type, collegeId, fee, createdBy)
VALUES ('Chess Championship', 'indoor', 1, 100, NULL),
       ('Relay Race', 'outdoor', 1, 50, NULL);
