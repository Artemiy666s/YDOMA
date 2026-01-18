import pool from '../database/connection';

export type Vacancy = {
  id: string;
  title: string;
  location: string;
  schedule: string;
  salary: string;
  duties: string[];
  requirements: string[];
  isActive?: boolean;
};

export class VacanciesRepository {
  async findAll(): Promise<Vacancy[]> {
    const [rows] = await pool.execute(
      'SELECT id, title, location, schedule, salary, duties, requirements, is_active FROM vacancies ORDER BY created_at DESC'
    );
    return (rows as any[]).map(this.mapRowToVacancy);
  }

  async findAllActive(): Promise<Vacancy[]> {
    const [rows] = await pool.execute(
      'SELECT id, title, location, schedule, salary, duties, requirements, is_active FROM vacancies WHERE is_active = TRUE ORDER BY created_at DESC'
    );
    return (rows as any[]).map(this.mapRowToVacancy);
  }

  async findById(id: number): Promise<Vacancy | null> {
    const [rows] = await pool.execute(
      'SELECT id, title, location, schedule, salary, duties, requirements, is_active FROM vacancies WHERE id = ?',
      [id]
    );
    const result = rows as any[];
    if (result.length === 0) return null;
    return this.mapRowToVacancy(result[0]);
  }

  async create(vacancy: Omit<Vacancy, 'id'>): Promise<Vacancy> {
    const dutiesStr = vacancy.duties.join('|');
    const requirementsStr = vacancy.requirements.join('|');
    const [result] = await pool.execute(
      'INSERT INTO vacancies (title, location, schedule, salary, duties, requirements, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [
        vacancy.title,
        vacancy.location,
        vacancy.schedule,
        vacancy.salary,
        dutiesStr,
        requirementsStr,
        vacancy.isActive !== undefined ? vacancy.isActive : true,
      ]
    );
    const insertId = (result as any).insertId;
    return { id: insertId.toString(), ...vacancy };
  }

  async update(id: number, vacancy: Partial<Omit<Vacancy, 'id'>>): Promise<boolean> {
    const fields: string[] = [];
    const values: any[] = [];

    if (vacancy.title) {
      fields.push('title = ?');
      values.push(vacancy.title);
    }
    if (vacancy.location) {
      fields.push('location = ?');
      values.push(vacancy.location);
    }
    if (vacancy.schedule) {
      fields.push('schedule = ?');
      values.push(vacancy.schedule);
    }
    if (vacancy.salary) {
      fields.push('salary = ?');
      values.push(vacancy.salary);
    }
    if (vacancy.duties) {
      fields.push('duties = ?');
      values.push(vacancy.duties.join('|'));
    }
    if (vacancy.requirements) {
      fields.push('requirements = ?');
      values.push(vacancy.requirements.join('|'));
    }
    if (vacancy.isActive !== undefined) {
      fields.push('is_active = ?');
      values.push(vacancy.isActive);
    }

    if (fields.length === 0) return false;

    values.push(id);
    const [result] = await pool.execute(
      `UPDATE vacancies SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return (result as any).affectedRows > 0;
  }

  async delete(id: number): Promise<boolean> {
    const [result] = await pool.execute('DELETE FROM vacancies WHERE id = ?', [id]);
    return (result as any).affectedRows > 0;
  }

  private mapRowToVacancy(row: any): Vacancy {
    return {
      id: row.id.toString(),
      title: row.title,
      location: row.location,
      schedule: row.schedule,
      salary: row.salary,
      duties: row.duties ? row.duties.split('|').filter((d: string) => d.trim()) : [],
      requirements: row.requirements ? row.requirements.split('|').filter((r: string) => r.trim()) : [],
      isActive: row.is_active === 1 || row.is_active === true,
    };
  }
}

export default new VacanciesRepository();
