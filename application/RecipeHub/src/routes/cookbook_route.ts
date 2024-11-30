import { Router } from "express";
import * as CookbookController from "@controllers/cookbook_controller";
import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./src/public/images/uploads");
  },
  filename: (req, file, cb) => {
    console.log(file);
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  fileFilter: (req, {mimetype}, cb) => {
    console.log("the file works here");
    const [, fileExt] = mimetype.split("/");
    if (fileExt === "jpeg" || fileExt === "jpg" || fileExt === "png") {
      cb(null, true);
    } else {
      cb(null, false);
    }
  },
});

export const router = Router();

//The routes are just for testing 
router.get("/:id(\\d+)", CookbookController.getRecipesFromCookbook);

router.get("/myCookbooks", CookbookController.getCookbooksByUser);

router.post("/create", upload.single("thumbnail"), CookbookController.createCookbook,);

router.post("/delete", CookbookController.deleteCookbook);

router.post("/setVisibility", CookbookController.setVisibility);

router.post("/remove", CookbookController.removeExistingRecipe);

router.get("/public", CookbookController.getallPublicCookbooks);

router.post("/addCollaborator", CookbookController.addCollaborator);

router.post("/removeCollaborator", CookbookController.removeCollaborator);

//edit routes