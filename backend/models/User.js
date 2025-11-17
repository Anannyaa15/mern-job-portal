const mongoose = require('mongoose');


const UserSchema = new mongoose.Schema({
name: { type: String, required: true },
email: { type: String, required: true, unique: true },
password: { type: String, required: true },
role: { type: String, enum: ['candidate','recruiter','admin'], required: true },
profilePic: String,
// candidate fields
headline: String,
location: String,
skills: [String],
resumeUrl: String,
experience: [{ title: String, company: String, startDate: Date, endDate: Date, description: String }],
// recruiter/company
company: { name: String, logoUrl: String, website: String, description: String },
createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('User', UserSchema);