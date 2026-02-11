// CLOUDINARY_URL=cloudinary://<your_api_key>:<your_api_secret>@doyfzebxa

const cloudinary = require("cloudinary").v2;
const {
  cloudinaryName,
  cloudinaryApi,
  cloudinarySecretKey,
} = require("../secret");

cloudinary.config({
  cloud_name: cloudinaryName,
  api_key: cloudinaryApi,
  api_secret: cloudinarySecretKey, // Click 'View API Keys' above to copy your API secret
});

module.exports = cloudinary;
/* 
const cloudinaryService = async () => {
  // Configuration
  cloudinary.config({
    cloud_name: cloudinaryName,
    api_key: cloudinaryApi,
    api_secret: cloudinarySecretKey, // Click 'View API Keys' above to copy your API secret
  });

  module.exports = cloudinaryService;

  // Upload an image
  const uploadResult = await cloudinary.uploader
    .upload(
      "https://res.cloudinary.com/demo/image/upload/getting-started/shoes.jpg",
      {
        public_id: "shoes",
      }
    )
    .catch((error) => {
      console.log(error);
    });

  console.log(uploadResult);

  // Optimize delivery by resizing and applying auto-format and auto-quality
  const optimizeUrl = cloudinary.url("shoes", {
    fetch_format: "auto",
    quality: "auto",
  });

  console.log(optimizeUrl);

  // Transform the image: auto-crop to square aspect_ratio
  const autoCropUrl = cloudinary.url("shoes", {
    crop: "auto",
    gravity: "auto",
    width: 500,
    height: 500,
  });

  console.log(autoCropUrl);
};
*/
