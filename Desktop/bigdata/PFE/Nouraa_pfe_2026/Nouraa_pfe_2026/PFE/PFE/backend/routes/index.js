const express = require('express');
const router = express.Router();
const homeController = require('../controllers/homeController');
const authController = require('../controllers/authController');

router.get('/', homeController.getAccueil);
router.get('/guides', homeController.getGuides);
router.get('/inscription', authController.getRegister);
router.post('/inscription', authController.postInscription);
router.get('/login', authController.getLogin);
router.post('/login', authController.postLogin);
router.get('/verification', authController.getVerification);
router.post('/verification', authController.postVerification);
router.get('/logout', authController.logout);

module.exports = router;