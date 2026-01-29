import { useForm } from "react-hook-form";

export const OrderForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  const send = (data) => console.log(data); // מדפיס הכל לקונסול

  return (
    <form onSubmit={handleSubmit(send)}>
      <input {...register("name", { required: true })} placeholder="שם מנה" />
      <input type="number" {...register("num", { min: 1 })} placeholder="כמות" />
      <input {...register("note", { maxLength: 10 })} placeholder="הערה קצרה" />
      <button type="submit">שלח הזמנה</button>
      
      {/* מציג שגיאה קטנה אם משהו לא תקין */}
      {Object.keys(errors).length > 0 && <p style={{color:'red'}}>יש טעות בטופס</p>}
    </form>
  );
};