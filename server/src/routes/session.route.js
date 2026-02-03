const express = require('express');
const {
    createSession,
    getAllSession
} = require('../controllers/session.controller.js');

const router = express.Router();

router.post('/', createSession);
router.get('/', getAllSession);

module.exports = router;