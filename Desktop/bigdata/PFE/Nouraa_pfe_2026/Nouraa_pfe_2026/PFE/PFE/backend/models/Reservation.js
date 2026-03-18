const db = require('../config/db');

class Reservation {
  static async findAll() {
    const [rows] = await db.query('SELECT * FROM reservations ORDER BY date_creation DESC');
    return rows;
  }

  static async findByTouriste(touristeId) {
    const [rows] = await db.query(
      'SELECT * FROM reservations WHERE id_touriste = ? ORDER BY date_creation DESC',
      [touristeId]
    );
    return rows;
  }

  static async findByPlan(planId) {
    const [rows] = await db.query('SELECT * FROM reservations WHERE id_plan = ?', [planId]);
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM reservations WHERE id = ?', [id]);
    return rows[0];
  }

  static async create(data) {
    const { id_plan, id_touriste, statut = 'EN_ATTENTE' } = data;
    const [result] = await db.query(
      'INSERT INTO reservations (id_plan, id_touriste, statut) VALUES (?, ?, ?)',
      [id_plan, id_touriste, statut]
    );
    return result.insertId;
  }

  static async updateStatus(id, statut) {
    const [result] = await db.query('UPDATE reservations SET statut = ? WHERE id = ?', [statut, id]);
    return result.affectedRows > 0;
  }

  static async delete(id) {
    const [result] = await db.query('DELETE FROM reservations WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }

  static async getFullDetails(reservationId) {
    const [rows] = await db.query(
      `SELECT r.*,
              p.titre as plan_titre, p.date_debut, p.date_fin, p.prix,
              u.nom_complet as touriste_nom, u.email as touriste_email
       FROM reservations r
       JOIN plans_touristiques p ON r.id_plan = p.id
       JOIN utilisateurs u ON r.id_touriste = u.id
       WHERE r.id = ?`,
      [reservationId]
    );
    return rows[0];
  }
}

module.exports = Reservation;