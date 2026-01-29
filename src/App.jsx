import RecipeForm from "./Components/features/AddRecipe.jsx";
import Dialog from "./Components/features/Dialog.jsx";
import { OrderForm } from "./Components/features/OrderForm.jsx";
import ShowAllRecipes from "./Components/features/ShowAllRecipes.jsx"
import { useKitchen } from "./Components/features/useKitchen.jsx";

function App() {
 const { isOpen, toggle } = useKitchen();// שימוש ב custom hook 
  return (
    <>
    <Dialog>
      
      <h3>סטטוס: {isOpen ? "פתוח" : "סגור"}</h3>
      <OrderForm />
      <button onClick={toggle}>שנה מצב</button>
    </Dialog>


    <Dialog>
    <h3>הפריט נוסף לסל! 🍔</h3>  
    <p>האם תרצי להמשיך לבחור מנות או לעבור לתשלום?</p>
    <div style={{ display: 'flex', gap: '10px' }}>
          <button>המשך בתפריט</button>
          <button style={{ backgroundColor: 'orange' }}>לעגלת הקניות</button>
        </div>
      </Dialog>

      <Dialog>
        <h2 style={{ color: 'green' }}>מבצע חם! 🔥</h2>
        <p>קני קינוח אחד וקבלי את השני בחצי מחיר!</p>
        <button>אני רוצה!</button>
      </Dialog>

      <Dialog>
        <h3>סלט יווני עשיר 🥗</h3>
        <ul>
          <li>ירקות טריים</li>
          <li>גבינה בולגרית 5%</li>
          <li>זעתר ושמן זית</li>
        </ul>
        <button>בחר רטבים</button>
      </Dialog>

      <div className="main-layout">
        <aside className="side-column">
          <RecipeForm />
        </aside>
        <section className="list-column">
          <ShowAllRecipes />
        </section>
      </div>
    </>
  );
}

export default App
