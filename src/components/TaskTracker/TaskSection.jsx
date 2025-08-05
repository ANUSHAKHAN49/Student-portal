import { useState } from "react";

const TaskSection = () => {
  const [task, setTask] = useState({
    description: "",
    priority: "Medium"
  });

  const [taskList, setTaskList] = useState([]);

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.description.trim() !== "") {
      setTaskList([...taskList, task]);
      setTask({ description: "", priority: "Medium" });
    }
  };

  const getPriorityStyle = (priority) => {
    if (priority === "High") {
      return { backgroundColor: "red", color: "white", padding: "10px", marginBottom: "10px", borderRadius: "5px" };
    } else if (priority === "Medium") {
      return { backgroundColor: "green", color: "white", padding: "10px", marginBottom: "10px", borderRadius: "5px" };
    } else {
      return { backgroundColor: "orange", color: "white", padding: "10px", marginBottom: "10px", borderRadius: "5px" };
    }
  };

  return (
    <div>
      <h1 style={{display:'flex',justifyContent: 'center'}}>Task Manager</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="description"
          placeholder="Enter Task"
          value={task.description}
          onChange={handleChange}
          style={styles.input}
        />
        <select style={{height:'50px', width:'100px',background:'#947918',padding:'10px', color:'white',borderRadius:'10px'}} name="priority" value={task.priority} onChange={handleChange}>
          <option  value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <button style={styles.btn} type="submit">Add Task</button>
      </form>

      <div>
        {taskList.map((item, index) => (
          <div key={index} style={getPriorityStyle(item.priority)}>
            <p><strong>Task:</strong> {item.description}</p>
            <p><strong>Priority:</strong> {item.priority}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
const styles = {
input:{
    padding: "15px",
    background: "#947918",
    border:'none',
    borderRadius: "10px",
    margin: "10px",
    height: "20px",
    width: "200px",
    marginBottom: "10px",
    color: "black",
    WebkitTextFillColor:'white',
   
},
btn:{padding:'10px',
        borderRadius:'10px',
        marginLeft:'60px',
        marginBotton:'20px',
        background:'lightblue',
        border:'none',
       
      }
}

export default TaskSection;
