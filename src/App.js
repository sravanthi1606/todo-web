import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import TodoComponent from "./Components/todo";
import ColorModeProvider from "./ThemeContext";

const App = () => {
  return (
    <ColorModeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TodoComponent />} />
        </Routes>
      </BrowserRouter>
    </ColorModeProvider>
  );
};

export default App;
