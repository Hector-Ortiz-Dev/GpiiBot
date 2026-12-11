const { model, Schema } = require("mongoose");

let testing = new Schema(
  {
    GuildID: String,
    UserID: String,
  },
  {
    timestamps: true,
  }
);

module.exports = model("testing", testing);
