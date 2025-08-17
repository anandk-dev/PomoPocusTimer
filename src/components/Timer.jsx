import { useRef, useState } from "react";

const Timer = () => {
	const [intialTime, setInitialTIme] = useState(600000);
	const timer = useRef(null);
	const handleStart = () => {
		timer.current = setInterval(() => {
			setInitialTIme((prev) => prev - 1000);
		}, 1000);
	};
	const formatTime = (ms) => {
		const sec = Math.floor(ms / 1000) % 60;
		const min = Math.floor(ms / 60000) % 60;
		return `${min} : ${sec}`;
	};
	const handleStop = () => {
		clearInterval(timer.current);
	};
	const handleReset = () => {
		clearInterval(timer.current);
		setInitialTIme(0);
	};
	return (
		<div>
			<span>{formatTime(intialTime)}</span>
			<button onClick={handleStart}>Start</button>
			<button onClick={handleStop}>Stop</button>
			<button onClick={handleReset}>Reset</button>
		</div>
	);
};

export default Timer;
