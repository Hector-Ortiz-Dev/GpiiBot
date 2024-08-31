const { model, Schema } = require("mongoose");

let itemSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        required: true,
    },
    isEquiped: {
        type: Boolean,
        required: true,
    },
    owner: {
        type: String,
        required: true,
    },
    stats: {
        attack: {
            type: Number,
            required: false,
        },
        defense: {
            type: Number,
            required: false,
        },
        speed: {
            type: Number,
            required: false,
        },
        luck: {
            type: Number,
            required: false,
        },
        health: {
            type: Number,
            required: false,
        },
        mana: {
            type: Number,
            required: false,
        },
    },
});

module.exports = model("Item", itemSchema);