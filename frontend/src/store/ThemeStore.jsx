import {create} from "zustand";
import {Dark, Light} from "../styles";

export const useThemeStore = create((setState, getState) => ({
    theme: 'light',
    themeStyle: Light,
    setTheme: () => {
        const {theme} = getState();
        setState({theme: theme === 'light' ? 'dark' : 'light'});
        setState({themeStyle: theme === 'light' ? Dark : Light});
    }
}));