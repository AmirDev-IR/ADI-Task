import { useState, useEffect } from "react";
import "./App.css";
import ListTask from "./ListTask";
import Cart from "./Cart";
import AddTaskForm from "./AddTaskForm";

export default function App() {
  const [date, setDate] = useState(new Date());
  useEffect(() => {
    const time = setInterval(() => {
      setDate(new Date());
    }, 60000);

    return () => clearInterval(time);
  }, []);
  const today = date.toLocaleDateString("fa-IR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const [listTask, Set_listTask] = useState(() => {
    const saved = localStorage.getItem("Save");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("Save", JSON.stringify(listTask));
  }, [listTask]);

  const NumberComplete = listTask.filter(
    (task) => task.completed === true,
  ).length;
  const incompleteQuantity = listTask.filter(
    (task) => task.completed === false,
  ).length;

  function toggleComplete(id) {
    Set_listTask(
      listTask.map((task) => {
        if (task.id === id) {
          return { ...task, completed: !task.completed };
        }
        return task;
      }),
    );
  }

  const sortedtask = [...listTask].sort((a, b) => {
    if (a.category === "مهم") return -1;
    if (b.category === "مهم") return 1;
    return 0;
  });

  const [filter, setfilter] = useState("all");
  let filteringtask = sortedtask;
  if (filter === "completed") {
    filteringtask = sortedtask.filter((task) => task.completed === true);
  } else if (filter === "pending") {
    filteringtask = sortedtask.filter((task) => task.completed === false);
  }

  function delet_listTask(id) {
    Set_listTask(listTask.filter((task) => task.id !== id));
  }

  function finsh_task() {
    Set_listTask(ListTask.filter((task) => category === true));
  }
  return (
    <div>
      <div className="main">
        <div className="main1" dir="rtl">
          <div className="main1-title1">
            <h1 id="main1-h1">
              ADI<span id="space">-</span>task
            </h1>
            <p id="main1-p">{today}</p>
          </div>

          <div id="main1-onlin">
            <span id="main1-onlin-span">.</span>
            <p id="main1-onlin-p">خصوصی وآفلاین</p>
          </div>
        </div>
        <div className="main2">
          <p id="main2-p-title">داشبورد کار های من</p>
          <h4 id="main2-h4-title">◆ امروزه تو کامل کل</h4>
          <div className="main2-boxAll">
            <Cart Cart_p={listTask.length} Cart_h3="تمام کار ها" />
            <Cart Cart_p={NumberComplete} Cart_h3="تمام شده" />
            <Cart Cart_p={incompleteQuantity} Cart_h3="مانده" />
          </div>
        </div>

        <AddTaskForm
          onAddTask={(newTask) => Set_listTask([...listTask, newTask])}
        />
      </div>
      <div id="main5">
        <div id="filtering">
          <div className="buttonFilter-hover">
            <button onClick={() => setfilter("all")} className="filter">
              همه کار ها
            </button>
          </div>

          <div className="buttonFilter-hover">
            <button onClick={() => setfilter("completed")} className="filter">
              انجام شده
            </button>
          </div>
          <div className="buttonFilter-hover">
            <button onClick={() => setfilter("pending")} className="filter">
              انجام نشده
            </button>
          </div>
        </div>

        {filteringtask.map((task) => (
          <ListTask
            key={task.id}
            title={task.value}
            category={task.category}
            completed={task.completed}
            onToggle={() => toggleComplete(task.id)}
            onDelet={() => delet_listTask(task.id)}
          />
        ))}
      </div>
    </div>
  );
}
