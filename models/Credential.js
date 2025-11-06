const mongoose = require("mongoose");

const credentialSchema = new mongoose.Schema({}, "credentials");

module.exports = mongoose.model("Credential", credentialSchema);
