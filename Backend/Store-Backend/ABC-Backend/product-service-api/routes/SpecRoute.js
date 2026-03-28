const express = require('express');
const specController = require('../controller/SpecController');
const router = express.Router();

router.get('/find-all', specController.loadAllData);
router.post('/create', specController.saveData);
router.put('/update/:id', specController.updateData);
router.delete('/delete/:id', specController.deleteData);

module.exports = router;