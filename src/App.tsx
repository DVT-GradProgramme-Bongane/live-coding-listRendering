import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router";
import IdeaBoardPage from "./pages/IdeaBoard";
import PageNotFoundPage from "./pages/PageNotFound";
import HomePage from "./pages/Home";
import GroceryListPage from "./pages/GroceryList";
import GuestListPage from "./pages/GuestList";
import ColorPalettePage from "./pages/ColorPalett";
import ReadingQuePage from "./pages/ReadingQue";

/*
Idea Board
Build a quick idea capture tool. 
There's a textarea (not a regular input) and a "Save Idea" button. 
Each idea gets added to a list of idea "cards" (just styled divs) below. 
Each card should show the idea text and the order number it was added (e.g. "Idea #1", "Idea #2"). 
Clear the textarea after each submission. 

*/

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="idea-board" element={<IdeaBoardPage />} />
        <Route path="grocery-list" element={<GroceryListPage />} />
        <Route path="guest-list" element={<GuestListPage />} />
        <Route path="color-palette" element={<ColorPalettePage />} />
        <Route path="reading-que" element={<ReadingQuePage />} />
        <Route path="*" element={<PageNotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
