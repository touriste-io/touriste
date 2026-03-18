const db = require('../config/db');

class Plan {
  static async findAll() {
    const [rows] = await db.query('SELECT * FROM plans_touristiques ORDER BY date_debut DESC');
    return rows;
  }

  static async findByGuide(guideId) {
    const [rows] = await db.query('SELECT * FROM plans_touristiques WHERE id_guide = ? ORDER BY date_debut DESC', [guideId]);
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.query('SELECT * FROM plans_touristiques WHERE id = ?', [id]);
    return rows[0];
  }

  static async create(data) {
    const { id_guide, titre, description, date_debut, date_fin, prix } = data;
    const [result] = await db.query(
      `INSERT INTO plans_touristiques (id_guide, titre, description, date_debut, date_fin, prix)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id_guide, titre, description, date_debut, date_fin, prix]
    );
    return result.insertId;
  }

  static async update(id, updates) {
    const allowedFields = ['titre', 'description', 'date_debut', 'date_fin', 'prix'];
    const entries = Object.entries(updates).filter(([key]) => allowedFields.includes(key));
    if (entries.length === 0) return false;

    const setClause = entries.map(([key]) => `${key} = ?`).join(', ');
    const values = entries.map(([, val]) => val);
    values.push(id);

    const [result] = await db.query(`UPDATE plans_touristiques SET ${setClause} WHERE id = ?`, values);
    return result.affectedRows > 0;
  }

  static async delete(id) {
    const [result] = await db.query('DELETE FROM plans_touristiques WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }

  static async getFullDetails(planId) {
    const [plan] = await db.query('SELECT * FROM plans_touristiques WHERE id = ?', [planId]);
    if (!plan[0]) return null;

    const [guide] = await db.query(
      `SELECT u.*, g.statut, g.abonnement_actif
       FROM utilisateurs u
       JOIN guides g ON u.id = g.id_utilisateur
       WHERE u.id = ?`,
      [plan[0].id_guide]
    );

    const [lieux] = await db.query(
      `SELECT pl.*, d.nom as delegation_nom, g.nom as gouvernorat_nom
       FROM plan_lieux pl
       JOIN delegations d ON pl.id_delegation = d.id
       JOIN gouvernorats g ON d.id_gouvernorat = g.id
       WHERE pl.id_plan = ?`,
      [planId]
    );

    return {
      ...plan[0],
      guide: guide[0] || null,
      lieux
    };
  }
}

module.exports = Plan;