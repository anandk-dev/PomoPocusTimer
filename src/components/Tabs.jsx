import { useEffect, useState } from "react";
import TimerDisplay from "./TimerDisplay";
import { useTimeSetting } from "../context/TimeContext";

const Tabs = () => {
	const { tabs } = useTimeSetting();

	const [activeTab] = useState(0);
	return (
		<>
			{tabs.map((tab, index) => {
				return (
					<div key={index}>
						{activeTab === index && (
							<TimerDisplay tab={tab} activeTab={activeTab} />
						)}
					</div>
				);
			})}
		</>
	);
};
export default Tabs;
