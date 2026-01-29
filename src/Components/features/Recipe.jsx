import { useDispatch } from "react-redux";
import { deleteRecipe } from "./recipeSlice";


function Recipe(props) {
  let dis = useDispatch();
  let r = props.recipe;

  return (
    /* הוספת ה-className שתואם ל-CSS הכהה והנקי שלנו */
    <div className="recipe-card">
      <img src={r.image} alt={r.name} className="recipe-image" />
      
      <div className="recipe-content">
        <h2 className="recipe-title">{r.name}</h2>
        
        {/* כפתור מחיקה מעוצב */}
        <button 
          className="btn-danger" 
          onClick={() => dis(deleteRecipe(r.id))}
        >
          מחק מתכון
        </button>
      </div>
    </div>
  );
}

export default Recipe;