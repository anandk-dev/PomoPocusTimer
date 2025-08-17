import { createContext, useContext, useState } from "react";

const TasksContext = createContext();
export const TasksProvider = ({ children }) => {
	const [tasks, setTasks] = useState([]);
	const [currentFocusTime, setCurrentFocusTime] = useState(25);
	return (
		<TasksContext.Provider
			value={{ tasks, setTasks, currentFocusTime, setCurrentFocusTime }}
		>
			{children}
		</TasksContext.Provider>
	);
};
export const useTasks = () => useContext(TasksContext);
