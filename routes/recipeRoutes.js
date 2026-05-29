import express from "express";

import {
  createRecipe,
  getRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
} from "../controllers/recipeController.js";

const router = express.Router();


// CREATE
router.post("/create", createRecipe);


// READ ALL
router.get("/", getRecipes);


// READ SINGLE
router.get("/:id", getRecipeById);


// UPDATE
router.put("/:id", updateRecipe);


// DELETE
router.delete("/:id", deleteRecipe);


export default router;