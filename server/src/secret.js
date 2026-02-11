require("dotenv").config();

// const serverPort = 3001;
const serverPort = process.env.SERVER_PORT || 3003;
const mongoDbUrl = process.env.MONGODB_ATLAS || process.env.LOCAL_DB;
const jwtActivationKey = process.env.JWT_ACTIVATION_KEY || "JWTSatf$@!3682874f";
const jwtAccessKey = "JWTSatf$@!8447474";
const jwtRefreshKey = "JWTSatf$#47474";
const jwtResetPasswordKey = process.env.JWT_RESTPASWORD_KEY;
const defaultImg = "public/image/users/default.svg";
const smtpUserName = process.env.SMTP_USERNAME;
const smtpPassword = process.env.SMTP_PASSWORD;
const clientURL = process.env.CLIENT_URL;

const cloudinaryName = process.env.CLOUDINARY_NAME;
const cloudinaryApi = process.env.CLOUDINARY_API;
const cloudinarySecretKey = process.env.CLOUDINARY_SECRET_KEY;

module.exports = {
  serverPort,
  mongoDbUrl,
  defaultImg,
  jwtActivationKey,
  smtpPassword,
  smtpUserName,
  clientURL,
  jwtAccessKey,
  jwtResetPasswordKey,
  jwtRefreshKey,
  cloudinaryName,
  cloudinaryApi,
  cloudinarySecretKey,
};
