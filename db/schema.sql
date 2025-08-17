IF DB_ID('intercollege') IS NULL
BEGIN
  CREATE DATABASE intercollege;
END
GO
USE intercollege;
GO

IF OBJECT_ID('Colleges', 'U') IS NOT NULL DROP TABLE Colleges;
IF OBJECT_ID('Users', 'U') IS NOT NULL DROP TABLE Users;
IF OBJECT_ID('Events', 'U') IS NOT NULL DROP TABLE Events;
IF OBJECT_ID('Registrations', 'U') IS NOT NULL DROP TABLE Registrations;
IF OBJECT_ID('Results', 'U') IS NOT NULL DROP TABLE Results;

CREATE TABLE Colleges (
  id INT IDENTITY PRIMARY KEY,
  name NVARCHAR(200) NOT NULL
);

CREATE TABLE Users (
  id INT IDENTITY PRIMARY KEY,
  name NVARCHAR(200) NOT NULL,
  email NVARCHAR(200) NOT NULL UNIQUE,
  passwordHash NVARCHAR(200) NOT NULL,
  role NVARCHAR(20) NOT NULL CHECK (role IN ('admin','teacher','student')),
  collegeId INT NULL REFERENCES Colleges(id)
);

CREATE TABLE Events (
  id INT IDENTITY PRIMARY KEY,
  name NVARCHAR(200) NOT NULL,
  type NVARCHAR(20) NOT NULL CHECK (type IN ('indoor','outdoor')),
  collegeId INT NULL REFERENCES Colleges(id),
  fee DECIMAL(10,2) NOT NULL DEFAULT 0,
  createdBy INT NULL REFERENCES Users(id),
  createdAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE Registrations (
  id INT IDENTITY PRIMARY KEY,
  eventId INT NOT NULL REFERENCES Events(id),
  studentId INT NOT NULL REFERENCES Users(id),
  status NVARCHAR(20) NOT NULL DEFAULT 'registered' -- registered/present/paid
);

CREATE TABLE Results (
  id INT IDENTITY PRIMARY KEY,
  eventId INT NOT NULL REFERENCES Events(id),
  studentId INT NOT NULL REFERENCES Users(id),
  position INT NOT NULL CHECK (position IN (1,2,3))
);
