import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();
export const ThemeProvider = ({children}) => {
	const [themeMode, setThemeMode] = useState("FOCUS");
	const handleTheme = (val) => {
		setThemeMode(val)
	}
	return <ThemeContext.Provider value={{themeMode, setThemeMode, handleTheme}}>
		{children}
	</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext);