const express = require('express');
const auth = require('./auth');
const student = require('./student');
const teacher = require('./teacher');
const admin = require('./admin');

const router = express.Router();

router.use('/auth', auth);
router.use('/student', student);
router.use('/teacher', teacher);
router.use('/admin', admin);

module.exports = router;
