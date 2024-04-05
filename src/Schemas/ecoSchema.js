const { model, Schema } = require('mongoose');

let ecoSchema = new Schema({
    GuildID: String,
    UserID: String,
    Bank: Number,
    Wallet: Number
});

module.exports = model('ecoSchema', ecoSchema);