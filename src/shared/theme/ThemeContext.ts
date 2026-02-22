import { createContext } from "react";
import type { Theme } from "./types";

interface ThemeContextProps {
	theme: Theme;
	setTheme: (theme: Theme) => void;
}

export const ThemeContext = createContext<ThemeContextProps | null>(null);