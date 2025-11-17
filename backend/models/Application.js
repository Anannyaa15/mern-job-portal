const mongoose = require('mongoose');


const ApplicationSchema = new mongoose.Schema({
job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
candidate: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
resumeUrl: String,
coverLetter: String,
status: { type: String, enum: ['applied','viewed','shortlisted','rejected','hired'], default: 'applied' },
appliedAt: { type: Date, default: Date.now },
recruiterMessage: String
});


module.exports = mongoose.model('Application', ApplicationSchema);