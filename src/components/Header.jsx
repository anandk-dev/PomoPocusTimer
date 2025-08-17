import { useEffect, useState } from "react";
import {
	config_white,
	graph_white,
	logo,
	three_dots,
	user_white,
} from "../assets/image-imports";
import { useTimeSetting } from "../context/TimeContext";
const Header = () => {
	const [hover, setHover] = useState(null);
	const { tabs, setTabs } = useTimeSetting();
	const [timeSetting, setTimeSetting] = useState(tabs);
	const handleInput = (e) => {
		const { name, value } = e.target;
		const temp = timeSetting.map((tab) =>
			tab.type === name ? { ...tab, timer: Number(value) } : tab
		);
		console.log("temp", temp);
		setTimeSetting(temp);
	};
	const saveTimeConfig = () => {
		setTabs(timeSetting);
		setHover(null);
	};
	useEffect(() => {}, [tabs]);
	console.log("tabssss", tabs);
	return (
		<header className="header">
			<div className="header-logo">
				<img src={logo} height={18} width={18} /> <h1>FOCUS SETTER</h1>
			</div>
			<div className="header-menu">
				<div>
					<button onMouseEnter={() => setHover("reports")}>
						<img src={graph_white} height={18} width={18} />
						Reports
					</button>
					{hover === "reports" && (
						<div
							className="popup"
							onMouseOut={() => {
								setHover(null);
							}}
						>
							You need to sign in to view your reports
						</div>
					)}
				</div>
				<div>
					<button onMouseEnter={() => setHover("setting")}>
						<img src={config_white} height={18} width={18} /> Setting
					</button>
					{hover === "setting" && (
						<div
							className="popup"
							onMouseLeave={() => {
								setHover(null);
							}}
						>
							<label>Set Focus Time:</label>
							<input
								type="number"
								placeholder="0"
								name="FOCUS"
								onChange={(event) => {
									handleInput(event);
								}}
								className="form-control"
							/>
							<label>Set Short Break Time:</label>
							<input
								type="number"
								placeholder="0"
								name="SHORT"
								onChange={(event) => {
									handleInput(event);
								}}
								className="form-control"
							/>
							<label>Set Long Break Time:</label>
							<input
								type="number"
								placeholder="0"
								name="LONG"
								onChange={(event) => {
									handleInput(event);
								}}
								className="form-control"
							/>
							<button className="btn" onClick={saveTimeConfig}>
								SAVE
							</button>
						</div>
					)}
				</div>
				<div>
					<button>
						<img src={user_white} height={18} width={18} /> Signin
					</button>
				</div>
				<div>
					<button>
						<img src={three_dots} height={18} width={18} />
					</button>
				</div>
			</div>
		</header>
	);
};
export default Header;
