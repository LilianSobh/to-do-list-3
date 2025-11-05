import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
const { toggleTheme } = useTheme();
return (
    <button className="theme-toggle" onClick={toggleTheme}>
    🌓
    </button>
);
}

export default ThemeToggle;
