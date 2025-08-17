import Header from "./Header";
import Tabs from "./Tabs";
import TasksComponent from "./TasksComponent";
import { useTheme } from "../context/ThemeContext";

const Home = () => {
	const { themeMode } = useTheme();
	return (
		<div className={`${themeMode}`}>
			<Header />
			<Tabs />
			<TasksComponent />
		</div>
	);
};
export default Home;
