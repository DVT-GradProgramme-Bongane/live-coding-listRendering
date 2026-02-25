import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

/*
Idea Board
Build a quick idea capture tool. 
There's a textarea (not a regular input) and a "Save Idea" button. 
Each idea gets added to a list of idea "cards" (just styled divs) below. 
Each card should show the idea text and the order number it was added (e.g. "Idea #1", "Idea #2"). 
Clear the textarea after each submission. 

*/

function App() {
  const [input, setInput ] = useState("");

  function handleSubmitIdea(event ){
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);

    const formJson = Object.fromEntries(formData.entries());

    
    console.log(formJson.k);
  }

  return (
    <>

    <form className="idea-capture-form" method="post" onSubmit={handleSubmitIdea}>
      <textarea id="save-idea-text">

      </textarea>
      <button className="save-idea-button">
        Save Idea
      </button>
      <ul>

      </ul>
    </form>
      
    </>
  )
}

export default App
