const Delegation = require('../models/Delegation');

/**
 * Get all delegations
 */
exports.getAllDelegations = async (req, res) => {
  try {
    const delegations = await Delegation.findAll();
    res.json(delegations);
  } catch (err) {
    console.error('Error getting delegations:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

/**
 * Get delegations by governorate
 */
exports.getDelegationsByGovernorate = async (req, res) => {
  const governorateId = req.params.gouvernoratId;

  try {
    const delegations = await Delegation.findByGovernorate(gouvernoratId);
    res.json(delegations);
  } catch (err) {
    console.error('Error getting delegations by governorate:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

/**
 * Get single delegation
 */
exports.getDelegation = async (req, res) => {
  const delegationId = req.params.id;

  try {
    const delegation = await Delegation.findById(delegationId);
    if (!delegation) {
      return res.status(404).json({ error: 'Delegation not found' });
    }
    res.json(delegation);
  } catch (err) {
    console.error('Error getting delegation:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

/**
 * Create new delegation
 */
exports.createDelegation = async (req, res) => {
  const { nom, id_gouvernorat } = req.body;

  try {
    const delegationId = await Delegation.create({
      nom,
      id_gouvernorat
    });
    res.json({ success: true, delegationId });
  } catch (err) {
    console.error('Error creating delegation:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

/**
 * Update delegation
 */
exports.updateDelegation = async (req, res) => {
  const delegationId = req.params.id;
  const { nom, id_gouvernorat } = req.body;

  try {
    await Delegation.update(delegationId, { nom, id_gouvernorat });
    res.json({ success: true });
  } catch (err) {
    console.error('Error updating delegation:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

/**
 * Delete delegation
 */
exports.deleteDelegation = async (req, res) => {
  const delegationId = req.params.id;

  try {
    await Delegation.delete(delegationId);
    res.json({ success: true });
  } catch (err) {
    console.error('Error deleting delegation:', err);
    res.status(500).json({ error: 'Server error' });
  }
};
