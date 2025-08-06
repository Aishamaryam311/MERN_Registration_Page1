const express = require('express');
const router = express.Router();
const Applicant = require('../models/Applicant');

// Post register new applicant
router.post('/', async(req, res) => {
    try{
        const applicant = new Applicant(req.body);
        await applicant.save();
        res.status(201).json(applicant);
    }catch(err){
        res.status(400).json({error: err.message});
    }
});

router.get('/', async(req, res) =>{
    try{
        const applicants = await Applicant.find();
        res.json(applicants);

    }catch(err){
        res.status(500).json({error: err.message});
    }
});

module.exports = router;

