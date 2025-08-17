import { createContext, useContext, useState } from "react";

const TimeContext = createContext();
export const TimeProvider = ({ children }) => {
	const menuTabs = [
		{ type: "FOCUS", timer: 25 },
		{ type: "SHORT", timer: 5 },
		{ type: "LONG", timer: 15 },
	];
	const [tabs, setTabs] = useState(menuTabs);
	return (
		<TimeContext.Provider value={{ tabs, setTabs }}>
			{children}
		</TimeContext.Provider>
	);
};
export const useTimeSetting = () => useContext(TimeContext);
