-- Migration script for existing databases
-- Run this to add new columns to the sessions table

ALTER TABLE sessions 
ADD COLUMN time_slot VARCHAR(50) NULL AFTER scheduled_time,
ADD COLUMN proposed_slots JSON NULL AFTER time_slot,
ADD COLUMN decline_reason VARCHAR(255) NULL AFTER status;

-- Update status field to support new statuses
-- PENDING, ACCEPTED, CONFIRMED, DECLINED, COMPLETED, CANCELLED
