import { useContext, useEffect, useRef, useState } from "react";
import { DEFAULT_TIMERS, TIMER_TYPES } from "../constants/constant";
import { useTheme } from "../context/ThemeContext";
import { useTasks } from "../context/tasksContext";
import { useTimeSetting } from "../context/TimeContext";

const TimerDisplay = ({ tab }) => {
	const [timer, setTimer] = useState(tab.timer * 60000);
	const [timerStarted, setTimerStarted] = useState(false);
	const { themeMode, handleTheme } = useTheme();
	const { setCurrentFocusTime, tasks } = useTasks();
	const {tabs } = useTimeSetting();
	const timerRef = useRef();
	const handleTimer = () => {
		setTimerStarted(true);
		timerRef.current = setInterval(() => {
			setTimer((prev) => prev - 1000);
		}, 1000);
	};
console.log('tabs[0].timer', tabs[0].timer)
	const [activeTimerType, setActiveTimerType] = useState(DEFAULT_TIMERS.FOCUS);

	const formatTime = (ms) => {
		const sec = Math.floor(ms / 1000) % 60;
		const min = Math.floor(ms / 60000) % 60;
		return `${min.toString().padStart(2, "0") * (tasks?.length || 1)} : ${sec
			.toString()
			.padStart(2, "0")}`;
	};
	const switchTimerStreak = (type) => {
		clearInterval(timerRef.current);
		setTimerStarted(false);
		if (type === TIMER_TYPES.FOCUS) {
			setTimer(tabs[0].timer * 60000);
			setCurrentFocusTime(tabs[0].timer * 60000);
			handleTheme(TIMER_TYPES.FOCUS);
			setActiveTimerType(TIMER_TYPES.FOCUS);
		} else if (type === TIMER_TYPES.LONG) {
			setTimer(tabs[2].timer * 60000);
			handleTheme(TIMER_TYPES.LONG);
			setActiveTimerType(TIMER_TYPES.LONG);
		} else {
			setTimer(tabs[1].timer * 60000);
			handleTheme(TIMER_TYPES.SHORT);
			setActiveTimerType(TIMER_TYPES.SHORT);
		}
	};
	const handleStop = () => {
		clearInterval(timerRef.current);
		setTimerStarted(false);
	};
	return (
		<div className="timer-display">
			<div className="timer-menu">
				<div
					className={`btn-${
						activeTimerType === TIMER_TYPES.FOCUS ? "active" : ""
					}`}
					onClick={() => {
						switchTimerStreak(TIMER_TYPES.FOCUS);
					}}
				>
					Focus
				</div>
				<div
					className={`btn-${
						activeTimerType === TIMER_TYPES.LONG ? "active" : ""
					}`}
					onClick={() => {
						switchTimerStreak(TIMER_TYPES.LONG);
					}}
				>
					Long Break
				</div>
				<div
					className={`btn-${
						activeTimerType === TIMER_TYPES.SHORT ? "active" : ""
					}`}
					onClick={() => {
						switchTimerStreak(TIMER_TYPES.SHORT);
					}}
				>
					Short Break
				</div>
			</div>
			<div className="timer-section">
				<div className="timer">{formatTime(timer)}</div>
			</div>
			<div className="timer-controller">
				{!timerStarted ? (
					<button
						className="control-btn"
						onClick={() => {
							handleTimer();
						}}
					>
						START
					</button>
				) : (
					<button
						className="control-btn"
						onClick={() => {
							handleStop();
						}}
					>
						PAUSE
					</button>
				)}
			</div>
		</div>
	);
};
export default TimerDisplay;
