import Recipe from "../models/Recipe.js";


// CREATE RECIPE
export const createRecipe = async (req, res) => {

  try {

    const recipe = await Recipe.create(req.body);

    res.status(201).json({
      message: "Recipe Created",
      recipe,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};



// GET ALL RECIPES
export const getRecipes = async (req, res) => {

  try {

    const recipes = await Recipe.find();

    res.status(200).json(recipes);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};



// GET SINGLE RECIPE
export const getRecipeById = async (req, res) => {

  try {

    const recipe = await Recipe.findById(req.params.id);

    res.status(200).json(recipe);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};




// UPDATE RECIPE
export const updateRecipe = async (req, res) => {

  try {

    const updatedRecipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedRecipe);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};




// DELETE RECIPE
export const deleteRecipe = async (req, res) => {

  try {

    await Recipe.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Recipe Deleted",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};