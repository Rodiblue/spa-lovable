import React, { createContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface IThemeProviderProps {
}

export const ThemeContext = createContext<any[]>([]);

export const ThemeProvider: React.FC<IThemeProviderProps> = (props: any) => {
    const [theme, set_theme] = useLocalStorage("theme" ,"dark");

    React.useEffect(() => {
        console.log(theme);
        if (theme === "light") {
            document.body.classList.add("light");
            document.body.classList.remove("gray");
            document.body.classList.remove("dark");
        } 
        else if (theme === "gray") {
            document.body.classList.remove("light");
            document.body.classList.remove("dark");
            document.body.classList.add("gray");
        }
        else {
            document.body.classList.remove("light");
            document.body.classList.remove("gray");
            document.body.classList.add("dark");
        }
    }, [theme]);

    return (
        <ThemeContext.Provider value={[theme, set_theme]}>
            {props.children}
        </ThemeContext.Provider>
    );
};