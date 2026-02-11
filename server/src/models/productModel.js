const { Schema, model } = require("mongoose");
const { defaultImg } = require("../secret");

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required!"],
      trim: true,
      unique: true,
      minlength: [3, "Product name should be minimum 3 character"],
    },
    slug: {
      type: String,
      required: [true, "Product slug is required!"],
      // unique: true,
      lowercase: true,
    },
    discription: {
      type: String,
      required: [true, "Product discription is required!"],
      trim: true,
      minlength: [3, "Product name should be minimum 10 character"],
    },
    price: {
      type: Number,
      required: [true, "Product Price is required!"],
      validate: {
        validator: (v) => v > 0,
        message: `Price should be greter than 0`,
      },
    },

    quantity: {
      type: Number,
      required: [true, "Product quantity is required!"],
      validate: {
        validator: (v) => v > 0,
        message: `Product quantity should be greter than 0`,
      },
    },

    sold: {
      type: Number,
      required: [true, "Product sold quantity is required!"],
      default: 0,
    },

    shiping: {
      type: Number,
      required: [true, "Product quantity is required!"],
      default: 0,
    },

    image: {
      // ==== for disk storage ====
      type: String,
      default: defaultImg,

      // ===== For memoryStorage
      // type: Buffer,
      // contentType: String,
      // required: [true, "Buffer image is required"],
    },
    cetegory: {
      type: Schema.Types.ObjectId,
      ref: "cetegories",
      required: [true, "Product quantity is required!"],
    },
  },
  { timestamps: true }
);

const productModel = model("products", productSchema);

module.exports = { productModel };
