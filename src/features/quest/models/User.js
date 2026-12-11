const { model, Schema } = require('mongoose');

let userSchema = new Schema({
    id_guild: {
        type: String,
        required: true
    },
    id_user: {
        type: String,
        required: true
    },
    gpicoins: {
        type: Number,
        default: 10
    },
    bank: {
        type: Number,
        default: 0
    },
});

module.exports = model('userSchema', userSchema);