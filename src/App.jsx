import { useState } from "react";
import './App.css'

function App() {
  const [fullname, setFullname] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [age, setAge] = useState("");

const addItem = () => {
  if (Fullname.trim() === "")return;
  setItems([...items, fullname, birthDate, age]);

  setFullname("")

    // 3. Delete Task Function
  const deleteTask = (indexToDelete) => {
    const newTasks = tasks.filter((_, index) => index !== indexToDelete);
    setTasks(newTasks);
  };

};

  return (
    <div >

      <h1>Who am i</h1>
      <p>Enter your personal detials</p>
      <br />
      <br />
      <br />

      <p>Full name:</p>

      <input
        type="text"
        value={fullname}
        onChange={(e) => setFullname(e.target.value)}
      />

      <br />

      <p>Birthday:</p>

      <input
        type="date"
        value={birthDate}
        onChange={(e) => setBirthDate(e.target.value)}
      />

      <br />

      <p>Age:</p>

      <input
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <br />
      <br />

      <button onClick={deleteTask}>
        
        reset
      </button>
      <br />
      <br />
      <br />
      <h2>Your are. {fullname} You were born on {birthDate}, which <br/>makes you years {age} old now. Long live and <br/> prosper human being.</h2>
    </div>
    
    
  )
}
export default App