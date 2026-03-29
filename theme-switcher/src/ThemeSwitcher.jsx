import { useState } from "react";

function ThemeSwitcher() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

    const lightTheme = {
        background: "#ffffff",
        text: "#000000",
        buttonBg: "#000000",
        buttonText: "#ffffff",
    };
    const darkTheme = {
        background: "#121212",
        text: "#ffffff",
        buttonBg: "#ffffff",
        buttonText: "#000000",
    };
  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <div
      style={{
        backgroundColor: theme.background,
        color: theme.text,
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        transition: "all 0.4s ease", 
      }}
    >
      <h1>TechInnovate Solutions</h1>

      <button
        onClick={toggleTheme}
        style={{
          padding: "12px 25px",
          fontSize: "16px",
          cursor: "pointer",
          border: "none",
          borderRadius: "8px",
          outline: "none",
          backgroundColor: theme.buttonBg,
          color: theme.buttonText,
          transition: "all 0.3s ease",
        }}
      >
        {isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </div>
  );
}

export default ThemeSwitcher;