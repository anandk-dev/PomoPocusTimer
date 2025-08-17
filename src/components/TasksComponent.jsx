import { useContext, useRef, useState } from "react";
import { logo, plus_circle_white, three_dots } from "../assets/image-imports";
import { useTasks } from "../context/tasksContext";
import AddTaskComponent from "./AddTaskComponent";

const TasksComponent = () => {
	const { tasks, setTasks, currentFocusTime } = useTasks();
	const [taskData, setTaskData] = useState({});
	const [allTasksCompleted, setAllTasksCompleted] = useState(false);
	const [showForm, setShowForm] = useState(false);
	const showTasksClearFeatures = useRef(null);
	const handleInput = (e) => {
		const { name, value } = e.target;
		setTaskData((prev) => ({
			...prev,
			[name]: value,
		}));
	};
	const handleSaveTask = () => {
		if (taskData.id) {
			setTasks((prev) =>
				prev.map((task) => (task.id === taskData.id ? taskData : task))
			);
			setShowForm(false);
		} else {
			setTasks((prev) => [
				...prev,
				{ ...taskData, completed: false, id: Date.now() },
			]);
			setTaskData({});
			setShowForm(false);
		}
	};
	const handleDeleteTask = (id) => {
		setTasks(tasks.filter((task) => task.id !== id));
		setShowForm(false);
	};
	const toggleTaskComplete = (id) => {
		const newTasks = tasks.map((task) => {
			return task.id === id ? { ...task, completed: !task.completed } : task;
		});
		setTasks(newTasks);
		const isAllcompleted = newTasks.every((task) => task.completed);
		setAllTasksCompleted(isAllcompleted);
	};
	const getTasksFinishTime = () => {
		const now = new Date();

		const taskCount = tasks?.length || 1;
		const totalTimeMs = (currentFocusTime || 0) * taskCount;
		// currentFocusTime is already in ms

		const finishTime = new Date(now.getTime() + totalTimeMs).toLocaleString();

		return finishTime;
	};
	const clearFinishedTasks = () => {
		const newTasks = tasks.filter((task) => !task.completed);
		setTasks(newTasks);
	};
	const clearAllTasks = () => {
		setTasks([]);
	};
	return (
		<div className="tasks-section">
			<div className="tasks-header">
				<div>
					<h2>Tasks</h2>
				</div>
				<div className="tasks-manage-icon">
					<img
						src={three_dots}
						height={16}
						width={16}
						onClick={() => {
							if (!showTasksClearFeatures.current) return;
							showTasksClearFeatures.current.style.display =
								showTasksClearFeatures.current.style?.display === "flex"
									? "none"
									: "flex";
						}}
					/>
					<div
						ref={showTasksClearFeatures}
						className="tasks-clear-features"
						onMouseLeave={() =>
							(showTasksClearFeatures.current.style.display = "none")
						}
					>
						<button onClick={clearFinishedTasks}>Clear Finished Tasks</button>
						<button onClick={clearAllTasks}>Clear Tasks</button>
					</div>
				</div>
			</div>
			{allTasksCompleted && (
				<div className="success-message">
					Congras!, All your tasks completed🎉
				</div>
			)}
			<div className="tasks-list">
				{!!tasks?.length > 0 &&
					tasks.map((task) => {
						return (
							<>
								{!showForm && (
									<div className="task-item">
										<div className="task-controls">
											<img
												src={logo}
												height={16}
												width={16}
												onClick={() => {
													toggleTaskComplete(task.id);
												}}
											/>
											{task.completed ? (
												<s>
													<b>{task?.taskText}</b>
												</s>
											) : (
												<span>{task?.taskText}</span>
											)}
											<img
												src={three_dots}
												height={16}
												width={16}
												onClick={() => {
													setTaskData(task);
													setShowForm(true);
												}}
											/>
										</div>
										<div>
											<input
												type="textarea"
												value={task?.taskNote}
												className="form-control"
											/>
										</div>
									</div>
								)}
							</>
						);
					})}

				{showForm && (
					<AddTaskComponent
						handleSaveTask={handleSaveTask}
						handleInput={handleInput}
						taskData={taskData}
						handleDeleteTask={handleDeleteTask}
						setTaskData={setTaskData}
						onCancel={() => setShowForm(false)}
					/>
				)}
				<button
					className="add-btn"
					onClick={() => {
						setShowForm(true);
						setTaskData({});
						setAllTasksCompleted(false);
					}}
				>
					<img src={plus_circle_white} height={16} width={16} />
					ADD TASK
				</button>

				<div className="finish-message">
					You should be finished your tasks by {getTasksFinishTime()}
				</div>
			</div>
		</div>
	);
};

export default TasksComponent;
