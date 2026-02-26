import type { BaseSyntheticEvent } from "react";

interface DialogProps {
  idea: string;
  dialogRef: React.Ref<HTMLDialogElement>;
  updateText: (event: BaseSyntheticEvent) => void;
  addIdea: (event: BaseSyntheticEvent) => void;
  closeIdeaModal: (event: BaseSyntheticEvent) => void;
}

export function DialogComponent({
  idea,
  dialogRef,
  updateText,
  addIdea,
  closeIdeaModal,
}: DialogProps) {
  return (
    <dialog className="add-idea-modal" ref={dialogRef}>
      <form className="idea-form">
        <textarea
          className="idea-textarea"
          onChange={updateText}
          value={idea}
        ></textarea>
        <button className="add-idea-button" onClick={addIdea}>
          Add
        </button>
        <button className="cancel-idea-button" onClick={closeIdeaModal}>
          Close
        </button>
      </form>
    </dialog>
  );
}
