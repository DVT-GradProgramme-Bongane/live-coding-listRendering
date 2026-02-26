// Guest List with Count
// Build a party guest list.
// There's a name input and an "Invite" button.
// When clicked, the name is added to the list.
// Above the list, display "X guests invited" where
// X updates as guests are added.
// If someone tries to add an empty name,
// don't add it and show a small red warning message instead.

import { useState, type BaseSyntheticEvent } from "react";
import Navbar from "../components/Navbar";

export default function GuestListPage() {
  const [guest, setGuest] = useState<string>("");
  const [guestList, setGuestList] = useState<(string | null)[]>([]);
  // update the input
  function updateText(event: BaseSyntheticEvent) {
    setGuest(event.target.value);
  }

  function addItem() {
    setGuestList((prevList) => {
      if (prevList.length === 0) prevList;
      return [...prevList, guest];
    });
    // Remove input text
    setGuest("");
  }

  return (
    <>
      <Navbar />
      <p>Guests invited: {guestList.length}</p>
      <input
        onChange={updateText}
        placeholder="Invite guest"
        value={guest}
      ></input>
      <button className="invite-button" onClick={addItem}>
        Invite
      </button>
      {guestList.map((guest) => {
        return <div>{guest}</div>;
      })}
    </>
  );
}
