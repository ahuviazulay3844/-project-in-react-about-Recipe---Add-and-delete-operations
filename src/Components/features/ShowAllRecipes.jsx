import {useSelector} from 'react-redux'
import Recipe from './Recipe'



function ShowAllRecipes()
{

    let arrRecipes = useSelector(x=>x.recipe.listRecipes)
    return(
        <>
        <ul>
                     {arrRecipes.map((item, idx) => (
                         <li key={item.id ?? item._id ?? idx}>
                             <Recipe recipe={item} />
                         </li>
                     ))}
        </ul>
        </>
    )
}export default ShowAllRecipes