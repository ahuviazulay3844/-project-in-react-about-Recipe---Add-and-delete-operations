# פרויקט מתכונים — Add & Delete (React + Redux)

תיאור מהיר

דרישות מוקדמות

התקנה והרצה
```bash
# התקנת חבילות
npm install

# הרצת סביבת פיתוח (Vite)
npm run dev

# או אם משתמשים ב־yarn
# yarn
# yarn dev
```

תיקיית הפרויקט ושימוש מהיר
	- `AddRecipe.jsx` — טופס להוספת מתכון (הטופס מוסיף עכשיו id אוטומטי ומשתמש ב־state מקומי).
	- `ShowAllRecipes.jsx` — מציג את כל המתכונים (מוסיף `key` לפריטים ברשימה).
	- `Recipe.jsx` — כרטיס מתכון (תמונה, כותרת, זמן הכנה וכפתור מחיקה).
	- `Dialog.jsx` — קומפוננטת דיאלוג פשוטה שמשתמשת ב־`children` ל־3 אזורים.
	- `recipeSlice.jsx` — slice של Redux לניהול רשימת המתכונים.

עיצוב

בדיקות ולידציה (רעיונות למטלה)

נקודות לשיפור וטיולים הבאים

קישורים מועילים

# פרויקט מתכונים — Add & Delete (React + Redux)

## תיאור
פרויקט תרגול ב‑React המציג רשימת כרטיסי מתכונים (Recipe Cards), מאפשר הוספה ומחיקה של מתכונים באמצעות טופס, ומשתמש ב‑Redux לניהול המצב.

## דרישות מערכת
- Node.js (16+) ו‑npm או yarn
- סביבה לפיתוח מבוססת Vite

## התקנה והרצה
להתקנת התלויות ולהרצת סביבת הפיתוח יש להריץ:

```bash
npm install
npm run dev
```

לביצוע build פרודקשן:

```bash
npm run build
npm run preview
```

## מבנה הקוד ותיאור קבצים מרכזיים
- `src/App.jsx` — רכיב השורש; מכיל את מבנה ה‑layout הכולל `Dialog`ים, `RecipeForm` ורשימת המתכונים (`ShowAllRecipes`).
- `src/Components/features/AddRecipe.jsx` — טופס להוספת מתכון; יוצר מזהה (`id`) אוטומטי בעת שליחה ושולח את הנתונים ל‑Redux.
- `src/Components/features/ShowAllRecipes.jsx` — מפיק את רשימת המתכונים מה‑Redux ומציג כל פריט כ־`<Recipe />` בתוך `li` עם `key` ייחודי.
- `src/Components/features/Recipe.jsx` — רכיב כרטיס מתכון; מציג תמונה, כותרת, מטא נתונים (לדוגמה: זמן הכנה, דרגת קושי) וכפתור מחיקה המפעיל אקשן Redux.
- `src/Components/features/Dialog.jsx` — קומפוננטת דיאלוג גנרית שמקבלת `children` לתצוגת אזורים שונים; ניתן להרחיב ל‑Portal ולשפר נגישות.
- `src/Components/features/recipeSlice.jsx` — Slice של Redux המכיל אקשנים ומפשט את הלוגיקה של הוספה/מחיקה ועדכון רשימת המתכונים.
- `src/Components/features/recipe.css` ו‑`src/App.css` — קבצי סגנון לאזורי הכרטיסים, טופס ו‑layout.

## בדיקות ופונקציונליות מקומית
- הוספת מתכון: בעת שליחה של הטופס, אובייקט המתכון מודפס בקונסול (F12) והוא מתווסף לרשימת ה‑Redux.
- מחיקת מתכון: לחיצה על כפתור המחיקה מסירה את הפריט מהממשק ומה‑Redux.
- מפתחות ברשימות: כל פריט ברשימה מוגדר עם `key` ייחודי (עדיפות לשימוש ב‑`id` ולא באינדקס).

## ולידציה
הטופס ניתן לשדרוג באמצעות `react-hook-form` או `Formik` עבור ולידציה ברמת לקוח. דוגמאות לבדיקה שניתן ליישם:

- required: שדות חובה כגון `name`.
- minLength / min value: וידוא אורך מינימלי או ערך מינימלי לשדות מתאימים.
- pattern: בדיקת פורמט ל‑URL או לכתובת אימייל.

בחלק מהגרסאות של הפרויקט הוכנסו בדיקות ולידציה באמצעות `react-hook-form` והוגדרו בדיקות בסיסיות כגון required ומחסומים על ערכים.

## שיפורים מומלצים
- הוספת תמונת ברירת מחדל (placeholder) עבור פריטים ללא תמונה.
- שיפור הנגישות של `Dialog` (role, aria-modal, focus trap ו‑ESC לסגירה).
- שמירה ב‑localStorage באמצעות `useLocalStorage` לשמירת המתכונים בין סשנים.
- הוספת בדיקות יחידה בעזרת Jest ו‑React Testing Library לאימות התרחישים העיקריים.

## קישורים מועילים
- React DevTools: https://react.dev/link/react-devtools
- אזהרת מפתחות ברשימות: https://react.dev/link/warning-keys

---

הקובץ `README.md` נערך כדי לתאר בצורה פורמלית את מבנה הפרויקט, הפעולות וההמלצות לשדרוג.


