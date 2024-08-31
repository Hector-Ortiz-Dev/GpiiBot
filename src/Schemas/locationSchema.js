const { model, Schema } = require("mongoose");

let locationSchema = new Schema({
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
    routes: {
        north: {
            type: String,
            required: false,
        },
        south: {
            type: String,
            required: false,
        },
        east: {
            type: String,
            required: false,
        },
        west: {
            type: String,
            required: false,
        },
    },
    type: {
        type: String,
        required: true,
    },
    region: {
        type: String,
        required: true,
    },
});

module.exports = model("Location", locationSchema);