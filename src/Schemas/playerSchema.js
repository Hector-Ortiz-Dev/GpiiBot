const { model, Schema } = require("mongoose");

let playerSchema = new Schema({
  discordId: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  stats: {
    level: {
      type: Number,
      default: 1,
    },
    xp: {
      type: Number,
      default: 0,
    },
    max_xp: {
      type: Number,
      default: 100,
    },
    health: {
      type: Number,
      default: 100,
    },
    max_health: {
      type: Number,
      default: 100,
    },
    mana: {
      type: Number,
      default: 100,
    },
    max_mana: {
      type: Number,
      default: 100,
    },
    attack: {
      type: Number,
      default: 10,
    },
    defense: {
      type: Number,
      default: 10,
    },
    speed: {
      type: Number,
      default: 10,
    },
    luck: {
      type: Number,
      default: 10,
    },
    gpii_coins: {
      type: Number,
      default: 0,
    },
    kills: {
      type: Number,
      default: 0,
    },
    deaths: {
      type: Number,
      default: 0,
    },
  },
  inventory: [
    {
      item: { type: Schema.Types.ObjectId, ref: "Item" },
      cantidad: { type: Number, default: 1 },
    },
  ],
  location: {
    location: { type: Schema.Types.ObjectId, ref: "Location" },
  },
  status: {
    type: String,
    enum: ["idle", "fighting", "resting"],
    default: "idle",
  },
});

module.exports = model("Player", playerSchema);
