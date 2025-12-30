import React, { useState } from "react";
 import { addRecipe } from "./recipeSlice";
import {  useDispatch } from "react-redux";

function RecipeForm() {

  let dis = useDispatch(); // יוזדיספץ מחזיר  משתנה שהוא פונקציה המצפה לקבל אקשן, שיישלח אל הרדוסר
  const [newRecipe, setRecipe] = useState({});

  const addR = (e) => {
    e.preventDefault();
    console.log("המתכון שנשלח:", newRecipe);
    dis(addRecipe(newRecipe));
  };


  const save = (e) => {
    let inputName = e.target.name;
    let copy = { ...newRecipe, [inputName]: e.target.value };
    setRecipe(copy);

    // = e.target.value);
  };

  return (
    <form onSubmit={addR}>
      <div>
        <label>
          Recipe Name:
          <input type="text" name="name" onChange={save} />
        </label>
      </div>
      <div>
        <label>
          Preparation Time (Minutes):
          <input type="number" name="prepTimeMinutes" onChange={save} />
        </label>
      </div>
      <div>
        <label>
          Difficulty:
          <input type="text" name="difficulty" onChange={save} />
        </label>
      </div>
      <div>
        <label>
          Image URL:
          <input type="text" name="image" onChange={save} />
        </label>
      </div>
      <button type="submit">Add Recipe</button>
    </form>
  );
}

export default RecipeForm;
