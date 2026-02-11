const multer = require("multer");
const path = require("path");
const createError = require("http-errors");
const {
  allowedFileType,
  maxFileSize,
  userImgDir,
  productImgDir,
} = require("../config");

// === File filter =================

const fileFilter = (req, file, cb) => {
  const extansionName = path.extname(file.originalname);

  if (!allowedFileType.includes(file.mimetype)) {
    return cb(new Error("file type not allowed!"), false);
  }
  {
    return cb(null, true);
  }
};

// === Disk storage for user =====================

const userStorage = multer.diskStorage({
  // destination: (req, file, cb) => {
  //   cb(null, userImgDir);
  // },
  filename: (req, file, cb) => {
    const extansionName = path.extname(file.originalname);
    const fileName = Date.now() + "-" + file.originalname;
    cb(null, fileName);
  },
});

// === upload user =====
const userUpload = multer({
  storage: userStorage,
  limits: { fileSize: maxFileSize },
  fileFilter,
});

// ===== Disk storage for products =====================

const productStorage = multer.diskStorage({
  // destination: (req, file, cb) => {
  //   cb(null, productImgDir);
  // },
  filename: (req, file, cb) => {
    const extansionName = path.extname(file.originalname);
    const fileName = Date.now() + "-" + file.originalname;
    cb(null, fileName);
  },
});

// ==== Product upload ==========

const productUpload = multer({
  storage: productStorage,
  limits: { fileSize: maxFileSize },
  fileFilter,
});

// ================== Memory storage ===========================================

// const productStorage = multer.memoryStorage();

// const productUpload = multer({
//   storage: productStorage,
//   limits: { fileSize: maxFileSize },
//   fileFilter: fileFilter,
// });

module.exports = { userUpload, productUpload };
