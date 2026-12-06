import "./ListTask.css";

export default function ListTask(props) {
  return (
    <div>
      <div id="TaskList">
        <button
          style={{
            backgroundColor: props.completed === false ? "white" : "green",
            color: props.completed === false ? "white" : "black",
          }}
          id="button"
          onClick={props.onToggle}
        >
          {props.completed ? "✓" : "✕"}
        </button>
        <div>
          <h3 id="title">{props.title}</h3>
          <p
            style={{ color: props.category === "مهم" ? "#b30b0bcb" : "green" }}
            id="category"
          >
            {props.category}
          </p>
        </div>
        <button id="buttonDelet" onClick={props.onDelet}>
          ✕
        </button>
      </div>
    </div>
  );
}
