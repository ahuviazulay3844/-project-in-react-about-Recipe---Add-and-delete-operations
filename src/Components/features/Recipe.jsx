import './recipe.css' 
import { useDispatch } from "react-redux";
import { deleteRecipe } from "./recipeSlice";

function Recipe (props){  
let dis = useDispatch(); // יוזדיספץ מחזיר  משתנה שהוא פונקציה המצפה לקבל אקשן, שיישלח אל הרדוסר
let r = props.recipe
    return(
        <>
        <h2>{r.name}</h2>
        <img src={r.image}></img>
        <button onClick={() => dis(deleteRecipe(r.id))}>מחק מתכון</button>

        </>
    )

}export default Recipe;