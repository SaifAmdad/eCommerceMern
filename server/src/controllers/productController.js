const path = require("path");
const { default: slugify } = require("slugify");
const { productModel } = require("../models/productModel");
const { successResponse } = require("./responseController");
const { cetegoryModel } = require("../models/cetegoryModel");
const { defaultImg } = require("../secret");
const deleteImg = require("../helper/deleteImg");
const cloudinary = require("../config/cloudinary");
const { publicIdFromUrl } = require("../helper/cloudinaryImgDelete");

const createProduct = async (req, res, next) => {
  try {
    const { name, discription, price, quantity, shiping, cetegory } = req.body;
    const slug = slugify(name);
    const image = req.file?.path;
    console.log("image : " + image);
    const cetegoryID = await cetegoryModel.findOne({ name: cetegory });
    console.log(cetegoryID._id);
    if (!cetegoryID) {
      throw new Error("Cetegory not found!");
    }

    const axist = await productModel.findOne({ slug: slug });
    console.log(axist);
    if (axist) {
      throw new Error("Product axist with same name");
    }
    // ==== for memory Storage =============
    // const imgBufferString = image.buffer.toString("base64");

    // if (!image || !image.buffer) {
    //   throw createError(409, "User image is required!.");
    // }

    // ==================================
    if (!image) {
      throw new Error("Product image is required!.");
    }

    const newProduct = {
      name,
      slug,
      discription,
      price,
      quantity,
      shiping,
      cetegory: cetegoryID._id,
    };

    if (image) {
      const response = await cloudinary.uploader.upload(image, {
        folder: "eCommerceMern/product",
      });

      console.log("Cloudinary " + response);
      newProduct.image = response.secure_url;
    }
    // === Memory storage ===
    // if (imgBufferString) {
    //   newProduct.image = imgBufferString;
    // }
    // console.log(newProduct);
    // await productModel.create(product);
    await productModel.create(newProduct);
    return successResponse(res, {
      statusCode: 200,
      message: "Product has been created successfully !",
      payload: {
        newProduct,
      },
    });
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const slug = req.params.slug;

    const product = await productModel.findOne({ slug: slug });
    if (!product) {
      throw new Error("Product not found with this slug");
    }
    const productImage = product.image;
    console.log(productImage);

    if (productImage !== defaultImg) {
      // await  deleteImg(productImage);
      const publicId = await publicIdFromUrl(productImage);
      const result = await cloudinary.uploader.destroy(
        `eCommerceMern/product/${publicId}`
      );
      console.log("Image deleted successfully!" + result);
    } else if (productImage == defaultImg) {
      console.log("Image is not exist. there is default image only");
    }
    await productModel.findOneAndDelete({ slug: slug });
    return successResponse(res, {
      statusCode: 200,
      message: "product was deleted !",
    });
  } catch (error) {
    next(error);
  }
};

const getProducts = async (req, res, next) => {
  try {
    const search = req.query.search || "";
    const limit = req.query.limit || 5;
    const page = req.query.page || 1;

    const searchRegExp = new RegExp(".*" + search + ".*", "i");
    const filter = {
      $or: [{ name: { $regex: searchRegExp } }],
    };
    // const options = { password: 0, isAdmin: 0, isBanned: 0 };
    const products = await productModel
      .find(filter)
      .populate("cetegory")
      .limit(limit)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const totalProducts = await productModel.find(filter).countDocuments();

    if (!products) {
      throw createError(404, "User not found");
    }

    // ====== Success Response ============================================

    return successResponse(res, {
      statusCode: 200,
      message: "Products were returned successfully!",
      payload: {
        products,
        pagination: {
          totalProducts,
          totalPages: Math.ceil(totalProducts / limit),
          prevPage: page - 1 > 0 ? page - 1 : null,
          currentPage: page,
          nextPage:
            page + 1 <= Math.ceil(totalProducts / limit) ? page + 1 : null,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

const getProduct = async (req, res, next) => {
  try {
    const slug = req.params.slug;

    const product = await productModel.findOne({ slug }).populate("cetegory");

    if (!product) {
      throw new Error("Product not found with this slug");
    }
    // const cetegory = await cetegoryModel.findById(product.cetegory);
    // console.log(cetegory.name, cetegory.slug);
    // const cetegoryName  = cetegory.name
    // const cetegorySlug  = cetegory.slug

    return successResponse(res, {
      statusCode: 200,
      message: "product was returned successfully !",
      payload: product,
    });
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const { slug } = req.params;

    const getInfo = req.body;
    const image = req.file?.path;
    console.log(getInfo);
    const product = await productModel.findOne({ slug: slug });

    const updateOptions = {
      new: true,
      runValidators: true,
      context: "query",
    };
    let updates = {};

    for (let key in getInfo) {
      if (["name", "price", "discription", "quantity"].includes(key)) {
        updates[key] = getInfo[key];
      } else console.log(getInfo[key]);
    }

    console.log(updates);
    if (updates.name) {
      updates.slug = slugify(updates.name);
    }
    console.log(slugify(updates.name));
    // const image = req.file;
    if (image) {
      if (image > 1024 * 1024 * 2) {
        throw new Error("Image is too large. image can be max 2 MB");
      }

      const response = await cloudinary.uploader.upload(image, {
        folder: "eCommerceMern/product",
      });

      // console.log("Cloudinary " + response);
      updates.image = response.secure_url;

      // updates.image = image;
      if (product.image !== defaultImg) {
        const publicId = await publicIdFromUrl(product.image);
        await cloudinary.uploader.destroy(`eCommerceMern/product/${publicId}`);
      }
      // product.image !== defaultImg && deleteImg(product.image);
    }

    // console.log(updates);
    const updatedProduct = await productModel.findOneAndUpdate(
      { slug },
      updates,
      updateOptions
    );

    // .select("-password");
    if (!updatedProduct) {
      throw new Error("Product not found with this slug");
    }
    return successResponse(res, {
      statusCode: 200,
      message: "Product has been created successfully !",
      payload: {
        updatedProduct,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProduct,
  deleteProduct,
  getProducts,
  getProduct,
  updateProduct,
};
