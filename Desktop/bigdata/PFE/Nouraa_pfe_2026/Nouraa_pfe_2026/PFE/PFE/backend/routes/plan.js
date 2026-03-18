const express = require('express');
const router = express.Router();
const planController = require('../controllers/planController');
const { verifGuide, verifTouriste, checkGuideValidated } = require('../middlewares/auth');

// Guide routes
router.get('/guide/plans', verifGuide, checkGuideValidated, planController.getGuidePlans);
router.get('/guide/plans/new', verifGuide, checkGuideValidated, planController.getNewPlan);
router.post('/guide/plans', verifGuide, checkGuideValidated, planController.createPlan);
router.put('/guide/plans/:id', verifGuide, checkGuideValidated, planController.updatePlan);
router.delete('/guide/plans/:id', verifGuide, checkGuideValidated, planController.deletePlan);

// Tourist routes
router.get('/plans', verifTouriste, planController.getAllPlans);
router.get('/plans/:id', planController.getPlanDetails);

// Public routes (for non-authenticated users to browse plans)
router.get('/public/plans', planController.getAllPlans);
router.get('/public/plans/:id', planController.getPlanDetails);

module.exports = router;
