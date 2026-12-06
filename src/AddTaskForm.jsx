import { useState } from "react";
import "./AddTaskForm.css";

// ما یه پراپس به اسم onAddTask می‌گیریم که از App.jsx میاد
export default function AddTaskForm({ onAddTask }) {
  const [category, set_category] = useState("عادی");
  const [InputValue, Set_InputValue] = useState("");

  function handleAdd() {
    if (InputValue.trim() === "") {
      alert("اخ بدون اینکه چیزی بنویسی میخوای اضافه کنی");
      return;
    }

    const NewTask = {
      id: Date.now(),
      value: InputValue,
      category: category,
      completed: false,
    };

    // 👇 این خط تسک رو می‌فرسته به App.jsx
    onAddTask(NewTask); 
    
    // ورودی رو خالی کن
    Set_InputValue("");
  }

  return (
    <div>
      {/* همون تیکه کدهای HTML (اینپوت و دکمه‌ها) که توی عکس ۱ و ۲ داشتی رو اینجا بذار */}
      <div className="main3">
        <button onClick={handleAdd} id="main3-button">+</button>
        <div id="main3-input-focus">
          <input
            id="main3-input"
            type="text"
            placeholder="کار امروز..."
            value={InputValue}
            onChange={(e) => Set_InputValue(e.target.value)}
          />
        </div>
      </div>

      <div id="main4-allbuton" style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button 
          className="main4-button" 
          onClick={() => set_category("مهم")}
          style={{
            padding: "10px 20px", border: "1px solid #ffffff6b", borderRadius: "8px",
            fontSize: "15px", cursor: "pointer", fontWeight: "600",
            backgroundColor: category === "مهم" ? "#933d3dd1" : "#2a2a2a",
            color: category === "مهم" ? "white" : "#ccc"
          }}
        >
          مهم
        </button>
        <button 
          className="main4-button" 
          onClick={() => set_category("عادی")}
          style={{
            padding: "10px 20px", border: "1px solid #ffffff6b", borderRadius: "8px",
            fontSize: "15px", cursor: "pointer", fontWeight: "600",
            backgroundColor: category === "عادی" ? "#438a52d1" : "#2a2a2a",
            color: category === "عادی" ? "white" : "#ccc"
          }}
        >
          عادی
        </button>
      </div>
    </div>
  );
}