import {
  useRef,
  useState,
  type BaseSyntheticEvent,
  type ChangeEvent,
} from "react";
import "./App.css";

/*
Idea Board
Build a quick idea capture tool. 
There's a textarea (not a regular input) and a "Save Idea" button. 
Each idea gets added to a list of idea "cards" (just styled divs) below. 
Each card should show the idea text and the order number it was added (e.g. "Idea #1", "Idea #2"). 
Clear the textarea after each submission. 

*/

function App() {
  const [ideasList, setIdeasList] = useState<(String | null)[]>([]);
  const [idea, setIdea] = useState<string>("");

  const dialogRef = useRef<HTMLDialogElement>(null);
  function openIdeaModal() {
    const dialog = dialogRef.current;
    dialog?.showModal();
  }
  function closeIdeaModal(event: BaseSyntheticEvent) {
    event.preventDefault();
    dialogRef.current?.close();
  }

  // onChange for textarea update the input
  function updateText(event: BaseSyntheticEvent) {
    setIdea(event.target.value);
  }

  // onClick of the button add the idea to the list
  // that will be rendered.
  function addIdea(event: BaseSyntheticEvent) {
    event?.preventDefault();
    setIdeasList((prevIdeasList) => {
      if (prevIdeasList.length === 0) return [idea];
      return [...prevIdeasList, idea];
    });
    // Clear the input text
    setIdea("");
    dialogRef.current?.close();
  }
  console.log(ideasList);
  const monthNames: String[] = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "Julu",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const currentDate = new Date();
  return (
    <>
      <header>
        <h1>Ideas</h1>
        <h3>
          {monthNames[currentDate.getMonth()] + " " + currentDate.getFullYear()}
        </h3>
      </header>
      <dialog ref={dialogRef}>
        <form>
          <textarea onChange={updateText} value={idea}></textarea>
          <button onClick={addIdea}>Add</button>
          <button onClick={closeIdeaModal}>Close</button>
        </form>
      </dialog>
      <button className="idea-modal-open" onClick={openIdeaModal}>
        +
      </button>

      {ideasList.map((idea, index) => {
        return (
          <div>
            {index + 1}
            {idea}
          </div>
        );
      })}
    </>
  );
}

export default App;
