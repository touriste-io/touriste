const Abonnement = require('../models/Abonnement');
const Guide = require('../models/Guide');
const User = require('../models/User');

/**
 * Get subscription details for a guide
 */
exports.getSubscription = async (req, res) => {
  const guideId = req.session.user.id;

  try {
    const guide = await Guide.findByUserId(guideId);
    const abonnement = await Abonnement.findByGuide(guideId);

    res.render('guide/abonnement', {
      user: req.session.user,
      guide,
      abonnement,
      isSubscribed: guide.abonnement_actif === 1,
      layout: 'minimal'
    });
  } catch (err) {
    console.error('Error getting subscription:', err);
    res.status(500).send('Server error');
  }
};

/**
 * Activate subscription for a guide
 */
exports.activateSubscription = async (req, res) => {
  const guideId = req.session.user.id;
  const { type_abonnement, duree } = req.body;

  try {
    // Update guide subscription status
    await Guide.update(guideId, {
      abonnement_actif: 1
    });

    // Create subscription record
    const abonnementId = await Abonnement.create({
      id_guide: guideId,
      type_abonnement,
      duree,
      date_debut: new Date(),
      statut: 'ACTIF'
    });

    res.json({ success: true, abonnementId });
  } catch (err) {
    console.error('Error activating subscription:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

/**
 * Get payment page
 */
exports.getPayment = async (req, res) => {
  const guideId = req.session.user.id;

  try {
    const guide = await Guide.findByUserId(guideId);

    res.render('guide/paiement', {
      user: req.session.user,
      guide,
      layout: 'minimal'
    });
  } catch (err) {
    console.error('Error getting payment page:', err);
    res.status(500).send('Server error');
  }
};

/**
 * Process payment
 */
exports.processPayment = async (req, res) => {
  const guideId = req.session.user.id;
  const { montant, methode_paiement, type_abonnement } = req.body;

  try {
    // Process payment logic here (integration with payment gateway)
    // For now, we'll simulate successful payment

    // Activate subscription
    await Guide.update(guideId, {
      abonnement_actif: 1
    });

    // Create subscription record
    const abonnementId = await Abonnement.create({
      id_guide: guideId,
      type_abonnement,
      duree: 30, // 30 days by default
      montant,
      methode_paiement,
      date_debut: new Date(),
      statut: 'ACTIF'
    });

    res.json({ success: true, abonnementId });
  } catch (err) {
    console.error('Error processing payment:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

/**
 * Cancel subscription
 */
exports.cancelSubscription = async (req, res) => {
  const guideId = req.session.user.id;

  try {
    // Update guide subscription status
    await Guide.update(guideId, {
      abonnement_actif: 0
    });

    // Update subscription record
    await Abonnement.updateByGuide(guideId, {
      statut: 'ANNULE',
      date_fin: new Date()
    });

    res.json({ success: true });
  } catch (err) {
    console.error('Error canceling subscription:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

/**
 * Get subscription history
 */
exports.getSubscriptionHistory = async (req, res) => {
  const guideId = req.session.user.id;

  try {
    const abonnements = await Abonnement.findByGuide(guideId);

    res.render('guide/abonnement-history', {
      user: req.session.user,
      abonnements,
      layout: 'minimal'
    });
  } catch (err) {
    console.error('Error getting subscription history:', err);
    res.status(500).send('Server error');
  }
};
