import { useState } from "react";
import { plus_circle_white } from "../assets/image-imports";

const AddTaskComponent = ({
	onCancel,
	taskData,
	handleInput,
	handleSaveTask,
	handleDeleteTask,
}) => {
	const [addNote, setAddNote] = useState(false);
	return (
		<>
			<div className="add-task-section">
				<input
					type="text"
					name="taskText"
					value={taskData?.taskText || ""}
					onChange={(event) => {
						handleInput(event);
					}}
					className="form-control"
					placeholder="What are you working on?"
				/>
				{addNote || taskData.id ? (
					<input
						type="textarea"
						name="taskNote"
						value={taskData?.taskNote || ""}
						onChange={(event) => {
							handleInput(event);
						}}
						className="form-control"
						placeholder="Notes here"
					/>
				) : (
					<button className="add-note-btn" onClick={() => setAddNote(true)}>
						+ Add Note
					</button>
				)}
				<div className="task-submit-section">
					{taskData.id && (
						<button
							className="btn"
							onClick={() => handleDeleteTask(taskData.id)}
						>
							Delete
						</button>
					)}

					<button className="btn" onClick={onCancel}>
						Cancel
					</button>
					<button className="btn" onClick={handleSaveTask}>
						SAVE
					</button>
				</div>
			</div>
		</>
	);
};
export default AddTaskComponent;
