const {
  createCetegory,
  getCetegory,
  getCetegories,
  updateCetegory,
  deleteCetegory,
} = require("../controllers/cetegoryController");
const { isLogin, isAdmin } = require("../middlewares/auth");
const runValidator = require("../validators");
const { cetegoryValidator } = require("../validators/cetegoryAuth");

const cetegoryRouter = require("express").Router();

cetegoryRouter.post(
  "/",
  cetegoryValidator,
  runValidator,
  // isLogin,
  isAdmin,
  createCetegory
);

cetegoryRouter.get("/", getCetegories);
cetegoryRouter.get("/:slug", getCetegory);
cetegoryRouter.put("/:slug", updateCetegory);
cetegoryRouter.delete("/:slug", deleteCetegory);

module.exports = cetegoryRouter;
