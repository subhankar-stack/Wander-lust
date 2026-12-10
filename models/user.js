const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const plm = require("passport-local-mongoose");
const passportLocalMongoose = typeof plm === "function" ? plm : plm.default;

const userSchema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  avatar: {
    url: {
      type: String,
      default: "",
    },
    filename: {
      type: String,
      default: "",
    },
  },
});

userSchema.plugin(passportLocalMongoose, {usernameQueryFields: ["email"]});

module.exports = mongoose.model("User", userSchema);