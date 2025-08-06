const mongoose = require('mongoose');

const internSchema = new mongoose.Schema({
    name: String,
    email: String,
    course: String,
    phone: String
});

module.exports = mongoose.model('Intern', internSchema);
