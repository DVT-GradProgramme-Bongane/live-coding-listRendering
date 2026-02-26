// Grocery List
// Build a grocery list app.
// There's a text input and an "Add Item" button.
// Typing in the input and clicking the button
// adds the item to a list rendered below.
// The button should be disabled if the input is empty.
// Bonus: show a message like "Your list is empty!" when t
// here are no items yet.

import { useState, type BaseSyntheticEvent } from "react";
import Navbar from "../components/Navbar";

export default function GroceryListPage() {
  const [groceryItem, setGroceryItem] = useState<string>("");
  const [groceryItemsList, setGroceryItemsList] = useState<(string | null)[]>(
    [],
  );
  // update the input
  function updateText(event: BaseSyntheticEvent) {
    setGroceryItem(event.target.value);
  }

  function addItem() {
    setGroceryItemsList((prevList) => {
      if (prevList.length === 0) prevList;
      return [...prevList, groceryItem];
    });
    // Remove input text
    setGroceryItem("");
  }
  return (
    <>
      <Navbar />
      <input
        onChange={updateText}
        placeholder="Add grocery item"
        value={groceryItem}
      ></input>
      <button className="add-item-button" onClick={addItem}>
        Add
      </button>
      {groceryItemsList.map((item) => {
        return <div>{item}</div>;
      })}
    </>
  );
}
