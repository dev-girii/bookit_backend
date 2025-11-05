import { pool } from '../db/connection';
import { Experience, Slot } from '../types';

export async function getAllExperiences(): Promise<Experience[]> {
  const result = await pool.query(
    'SELECT * FROM experiences ORDER BY created_at DESC'
  );
  return result.rows;
}

export async function getExperienceById(id: number): Promise<Experience | null> {
  const result = await pool.query(
    'SELECT * FROM experiences WHERE id = $1',
    [id]
  );
  return result.rows[0] || null;
}

export async function getSlotsByExperienceId(
  experienceId: number
): Promise<Slot[]> {
  const result = await pool.query(
    `SELECT * FROM slots 
     WHERE experience_id = $1 
     AND is_active = true 
     AND date >= CURRENT_DATE
     AND available_spots > 0
     ORDER BY date, start_time`,
    [experienceId]
  );
  return result.rows;
}

export async function getSlotById(id: number): Promise<Slot | null> {
  const result = await pool.query(
    'SELECT * FROM slots WHERE id = $1',
    [id]
  );
  return result.rows[0] || null;
}

