const mongoose = require('mongoose');

const CertificateSchema = new mongoose.Schema({
    studentName: { type: String, required: true },
    title: { type: String, required: true },
    fileUrl: { type: String },
    issuedAt: { type: Date, default: Date.now },
    blockchainId: { type: String }
});

module.exports = mongoose.model('Certificate', CertificateSchema);
