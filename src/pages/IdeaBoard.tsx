import { useRef, useState, type BaseSyntheticEvent } from "react";
import HeaderComponent from "../components/Header";
import { DialogComponent } from "../components/Dialog";
import Navbar from "../components/Navbar";

export default function IdeaBoardPage() {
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

  return (
    <>
      <Navbar />
      <HeaderComponent />
      <DialogComponent
        idea={idea}
        dialogRef={dialogRef}
        updateText={updateText}
        addIdea={addIdea}
        closeIdeaModal={closeIdeaModal}
      />
      <button className="idea-modal-open" onClick={openIdeaModal}>
        +
      </button>

      {ideasList.map((idea, index) => {
        return (
          <div>
            {index + 1}.{idea}
          </div>
        );
      })}
    </>
  );
}
