const slugify = require("slugify");
const { cetegoryModel } = require("../models/cetegoryModel");

const createCetegoryService = async (name) => {
  try {
    const newCetegory = await cetegoryModel.create({
      name,
      slug: slugify(name),
    });
    return newCetegory;
  } catch (error) {
    throw new Error("Already exist!");
  }
};

const updateCetegoryService = async (slug, name) => {
  try {
    const filter = { slug };
    const updates = { $set: { name: name, slug: slugify(name) } };
    const options = { new: true };
    const updateCetegory = await cetegoryModel.findOneAndUpdate(
      filter,
      updates,
      options
    );

    console.log(updateCetegory);
    if (!updateCetegory) {
      throw new Error("Invlid slug. not found");
    }
    return updateCetegory;
  } catch (error) {
    throw new Error(error);
  }
};

const deleteCetegoryService = async (slug) => {
  try {
    const resutl = await cetegoryModel.findOneAndDelete({ slug });
    if (!resutl) {
      throw new Error("Not found");
    }
    return resutl;
  } catch (error) {
    throw new Error(error);
  }
};
module.exports = {
  createCetegoryService,
  updateCetegoryService,
  deleteCetegoryService,
};
