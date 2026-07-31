import { useState, useEffect } from "react";
import { getProjects } from "../services/projectService";
import {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
} from "../services/taskService";
import "../styles/Tasks.css";

function Tasks() {
 
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [taskStatus, setTaskStatus] = useState("");
  const [taskProject, setTaskProject] = useState("");
  const [editTaskIndex, setEditTaskIndex] = useState(null);
  const [isEditingTask, setIsEditingTask] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      
      setTasks(data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchProjects = async () => {
  try {
    const data = await getProjects();
    
    setProjects(data);
  } catch (error) {
    console.log(error);
  }
};

  fetchTasks();
  fetchProjects();
}, []);

  const handleAddTask = async () => {
  const newTask = {
    title: taskName,
    project: taskProject,
    dueDate: dueDate,
    status: taskStatus,
  };

  if (isEditingTask) {
  try {
    const updatedTask = await updateTask(
      tasks[editTaskIndex]._id,
      newTask
    );

    const updatedTasks = [...tasks];
    updatedTasks[editTaskIndex] = updatedTask;

    setTasks(updatedTasks);
    setIsEditingTask(false);
    setEditTaskIndex(null);

    setTaskName("");
    setTaskProject("");
    setDueDate("");
    setTaskStatus("");
    return;

  } catch (error) {
    console.log(error);
    
  }
}

  try {
  const savedTask = await addTask(newTask);

  setTasks([...tasks, savedTask]);

  setTaskName("");
  setTaskProject("");
  setDueDate("");
  setTaskStatus("");

  
} catch (error) {
  console.log(error);
  
}

};

const handleEditTask = (index) => {
  const task = tasks[index];

  setTaskName(task.title);
  setTaskProject(task.project?._id);
  setDueDate(task.dueDate);
  setTaskStatus(task.status);

  setEditTaskIndex(index);
  setIsEditingTask(true);
 
};

  return (
  <div className="tasks-container">
      <h1>Tasks Page</h1>
      <p>Manage your tasks here.</p>
      <h2>Add New Task</h2>

      <input
        type="text"
        placeholder="Enter Task Name"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
      />
      <select
        value={taskProject}
        onChange={(e) => setTaskProject(e.target.value)}
      >
        <option value="">Select Project</option>

        {projects.map((project) => (
          <option key={project._id} value={project._id}>
           {project.title}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={dueDate ? dueDate.split("T")[0] : ""}
        onChange={(e) => setDueDate(e.target.value)}
      />

    <select
      value={taskStatus}
      onChange={(e) => setTaskStatus(e.target.value)}
    >
      <option value="">Select Status</option>
      <option value="Pending">Pending</option>
      <option value="Completed">Completed</option>
    </select>

    <button onClick={handleAddTask}>
        Save Task
      </button>

      <h2>Task List</h2>

      <input
  type="text"
  placeholder="🔍 Search Task..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>

      {tasks
  .filter((task) =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
  )
  .map((task, index) => (
    <div key={index} className="task-card">
        <h3>{task.title}</h3>
        <p>Project: {task.project?.title}</p>
        <p>Due Date: {task.dueDate?.split("T")[0]}</p>
        <p>Status: {task.status}</p>

        <button onClick={() => handleEditTask(index)}>
          Edit
        </button>

        <button
          onClick={async () => {
            try {
              await deleteTask(tasks[index]._id);

              const updatedTasks = tasks.filter((_, i) => i !== index);
              setTasks(updatedTasks);
            } catch (error) {
              console.log(error);
            }
          }}
        >
          Delete
        </button>

         
    </div>
    ))}
    </div>
  );
}

export default Tasks;