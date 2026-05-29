import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema(
  {
    title: String,
    category: String,
    time: String,
    description: String,

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    savedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    reviews: [
      {
        userId: String,
        text: String,
        rating: Number,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Recipe", recipeSchema);