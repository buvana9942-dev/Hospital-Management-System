CREATE DATABASE hospital;

USE hospital;

CREATE TABLE patients(
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100),
 age INT,
 disease VARCHAR(100)
);

CREATE TABLE doctors(
 id INT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100),
 specialization VARCHAR(100)
);

CREATE TABLE appointments(
 id INT AUTO_INCREMENT PRIMARY KEY,
 patient_name VARCHAR(100),
 doctor_name VARCHAR(100),
 appointment_date DATE
);