const express = require('express');
const router = express.Router();
const gouvernoratController = require('../controllers/gouvernoratController');

router.get('/gouvernorats', gouvernoratController.getAllGovernorats);
router.get('/gouvernorats/:id', gouvernoratController.getGovernorat);
router.post('/gouvernorats', gouvernoratController.createGovernorat);
router.put('/gouvernorats/:id', gouvernoratController.updateGovernorat);
router.delete('/gouvernorats/:id', gouvernoratController.deleteGovernorat);

module.exports = router;
