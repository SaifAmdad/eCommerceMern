const path = require("path");

const publicIdFromUrl = async (imageUrl) => {
  const pathSegment = imageUrl.split("/");

  const lastSegment = pathSegment[pathSegment.length - 1];
  const extentionName = path.extname(lastSegment);
  console.log(extentionName);
  const publicId = lastSegment.replace(extentionName, "");
  return publicId;
};

module.exports = { publicIdFromUrl };
