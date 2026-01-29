import React, { useState } from "react";
 import { addRecipe } from "./recipeSlice";
import {  useDispatch } from "react-redux";

function RecipeForm() {

  const dis = useDispatch(); // dispatch function
  const [newRecipe, setRecipe] = useState({});

  const addR = (e) => {
    e.preventDefault();
    const recipeWithId = { id: Date.now(), ...newRecipe };
    console.log("המתכון שנשלח:", recipeWithId);
    dis(addRecipe(recipeWithId));
    // reset form
    setRecipe({});
    e.target.reset();
  };

  const save = (e) => {
    const inputName = e.target.name;
    const value = e.target.type === 'number' ? (e.target.value === '' ? '' : Number(e.target.value)) : e.target.value;
    setRecipe(prev => ({ ...prev, [inputName]: value }));
  };

  return (
    <form className="recipe-form" onSubmit={addR}>
      <h3>הוספת מתכון</h3>
      <div className="form-row">
        <label>Recipe Name:</label>
        <input type="text" name="name" onChange={save} required minLength={3} />
      </div>
      <div className="form-row">
        <label>Preparation Time (Minutes):</label>
        <input type="number" name="prepTime" onChange={save} min={1} />
      </div>
      <div className="form-row">
        <label>Difficulty:</label>
        <input type="text" name="difficulty" onChange={save} />
      </div>
      <div className="form-row">
        <label>Image URL:</label>
        <input type="text" name="image" onChange={save} />
      </div>
      <div className="form-actions">
        <button type="submit" className="btn-primary">Add Recipe</button>
      </div>
    </form>
  );
}

export default RecipeForm;
