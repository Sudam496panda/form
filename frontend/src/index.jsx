 import { useState } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("https://form-1-bsoo.onrender.com/submit", {
        name: name,
        email: email,
      });

      alert(response.data);

      // clear form
      setName("");
      setEmail("");
    } catch (error) {
      console.error(error);
      alert("Error submitting form");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" ,backgroundColor: "#f0f0f0", padding: "20px", borderRadius: "10px"}}>
      <h2>Simple Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
