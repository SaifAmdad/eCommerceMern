const userImgDir = "public/image/users"; // For diskStorage
const productImgDir = "public/image/products"; // For diskStorage
const maxFileSize = 2097152;
const allowedFileType = [
  // "jpg",
  // "jpeg",
  // "png",
  // "svg+xml",

  "image/jpg",
  "image/webp",
  "image/jpeg",
  "image/png",
  "image/svg+xml",
];

module.exports = { maxFileSize, allowedFileType, userImgDir, productImgDir };
