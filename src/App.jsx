import { useState } from "react";
import "./App.css";
import Home from "./components/Home";
import { ThemeProvider } from "./context/ThemeContext";
import { TasksProvider } from "./context/tasksContext";
import { TimeProvider } from "./context/TimeContext";

function App() {
	return (
		<ThemeProvider>
			<TasksProvider>
				<TimeProvider>
					<div className="App">
					<Home />
				</div>
				</TimeProvider>
			</TasksProvider>
		</ThemeProvider>
	);
}

export default App;
