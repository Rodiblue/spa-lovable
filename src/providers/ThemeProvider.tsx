import React, { createContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface IThemeProviderProps {
}

export const ThemeContext = createContext<any[]>([]);

export const ThemeProvider: React.FC<IThemeProviderProps> = (props: any) => {
    const [theme, set_theme] = useLocalStorage("theme" ,"gray");

    React.useEffect(() => {
        console.log(theme);
        if (theme === "dark") {
            document.body.classList.add("dark");
        } 
        else {
            document.body.classList.remove("dark");
        }
    }, [theme]);

    return (
        <ThemeContext.Provider value={[theme, set_theme]}>
            {props.children}
        </ThemeContext.Provider>
    );
};