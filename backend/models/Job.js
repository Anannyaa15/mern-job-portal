const mongoose = require('mongoose');


const JobSchema = new mongoose.Schema({
title: { type: String, required: true },
company: { id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, name: String, logoUrl: String },
description: String,
location: String,
employmentType: { type: String, enum: ['Full-time','Part-time','Contract','Internship'] },
seniority: { type: String, enum: ['Intern','Entry','Mid','Senior','Lead'] },
salaryRange: String,
skills: [String],
perks: [String],
postedAt: { type: Date, default: Date.now },
isActive: { type: Boolean, default: true },
applicantsCount: { type: Number, default: 0 }
});


JobSchema.index({ title: 'text', description: 'text', 'company.name': 'text' });


module.exports = mongoose.model('Job', JobSchema);