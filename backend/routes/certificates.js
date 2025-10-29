const express=require('express');
const router=express.Router();
const {createCertificate,getCertificates,verifyCertificate} = require('../controllers/certificateController');

router.post('/',createCertificate);
router.get('/',getCertificates);
router.get('/verify/:blockchainId',verifyCertificate);

module.exports = router;
