const { Schema, model } = require("mongoose");

const cetegorySchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Cetegory name is required!"],
      trim: true,
      unique: true,
      minlength: [3, "Cetegory name should be minimum 3 character"],
    },
    slug: {
      type: String,
      required: [true, "Cetegory name is required!"],
      unique: true,
      lowercase: true,
    },
  },
  { timestamps: true }
);

const cetegoryModel = model("cetegories", cetegorySchema);

module.exports = { cetegoryModel };
