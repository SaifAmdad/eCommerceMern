const fs = require("fs").promises;

const deleteImg = async (imagePath) => {
  try {
    await fs.access(imagePath);
    await fs.unlink(imagePath);
    console.log("deleted");
  } catch (error) {
    console.error("cannot delete");
  }

  //   fs.access(imagePath)
  //     .then(() => fs.unlink(imagePath))
  //     .then(() => console.log("Image deleted"))
  //     .catch((err) => console.error("cannot delete"));
};

module.exports = deleteImg;
