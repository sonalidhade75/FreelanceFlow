import { useState, useEffect } from "react";
import { getTasks } from "../services/taskService";
import { startTimer, stopTimer } from "../services/timeEntryService";
import "../styles/TimeTracker.css";

function TimeTracker() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [hourlyRate, setHourlyRate] = useState("");
  const [selectedProject, setSelectedProject] = useState("");
  const [tasks, setTasks] = useState([]);
  const [timeEntryId, setTimeEntryId] = useState(null);

  useEffect(() => {
    let timer;

    if (isRunning) {
      timer = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isRunning]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await getTasks();
        setTasks(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchTasks();
  }, []);

  const formatTime = () => {
  const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  return `${hrs}:${mins}:${secs}`;
};

  const calculateAmount = () => {
    const hours = seconds / 3600;
    return (hours * Number(hourlyRate || 0)).toFixed(2);
  };
  const selectedTask = tasks.find(
  (task) => task._id === selectedProject
);

  return (
    <div className="time-tracker-container">
      <h1>⏱ Time Tracker</h1>
      <p>Track your working hours here.</p>

      <div className="timer-display">
        {formatTime()}
      </div>

      <div className="input-group">
        <select
          value={selectedProject}
          onChange={(e) => setSelectedProject(e.target.value)}
        >
          <option value="">Select Task</option>

          {tasks.map((task) => (
            <option key={task._id} value={task._id}>
              {task.title}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Enter Hourly Rate"
          value={hourlyRate}
          onChange={(e) => setHourlyRate(e.target.value)}
        />
      </div>

      <div className="invoice-box">
        <h2>Invoice Amount: ₹{calculateAmount()}</h2>
        <p>
  Selected Task: {selectedTask ? selectedTask.title : "None"}
</p>
      </div>

      <div className="button-group">
        <button
          className="start-btn"
          onClick={async () => {
            if (!selectedProject) {
              alert("Please select a task first.");
              return;
            }

            try {
              const entry = await startTimer(selectedProject);
              setTimeEntryId(entry._id);
              setIsRunning(true);
            } catch (error) {
              console.log(error);
            }
          }}
        >
          Start
        </button>

        <button
          className="stop-btn"
          onClick={async () => {
            setIsRunning(false);

            if (!timeEntryId) return;

            try {
              await stopTimer(timeEntryId);
              alert("Timer stopped successfully!");
            } catch (error) {
              console.log(error);
            }
          }}
        >
          Stop
        </button>

        <button
          className="reset-btn"
          onClick={() => setSeconds(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default TimeTracker;