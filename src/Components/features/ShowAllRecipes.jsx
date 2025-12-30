import {useSelector} from 'react-redux'
import Recipe from './Recipe'



function ShowAllRecipes()
{

    let arrRecipes = useSelector(x=>x.recipe.listRecipes)
    return(
        <>
        <ul>
           {arrRecipes.map(item =><li>
            <Recipe recipe ={item}></Recipe>
           </li>)}
        </ul>
        </>
    )
}export default ShowAllRecipes