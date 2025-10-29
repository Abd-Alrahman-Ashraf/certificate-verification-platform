const Certificate = require('../models/Certificate');

exports.createCertificate=async(req,res)=>{
    try{
        const {studentName,title,fileUrl,blockchainId}=req.body;
        const cert = new Certificate({studentName,title,fileUrl,blockchainId});
        await cert.save();
        res.status(201).json(cert);
    }catch(err){ res.status(500).json({error:err.message}); }
};

exports.getCertificates=async(req,res)=>{
    try{ const certs=await Certificate.find(); res.json(certs); } 
    catch(err){ res.status(500).json({error:err.message}); }
};

exports.verifyCertificate=async(req,res)=>{
    try{
        const {blockchainId}=req.params;
        const cert = await Certificate.findOne({blockchainId});
        if(cert) res.json({valid:true,certificate:cert});
        else res.json({valid:false});
    }catch(err){ res.status(500).json({error:err.message}); }
};
