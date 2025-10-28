import React, { useState } from "react";
import axios from "axios";

function Delete() {
  const [id, setId] = useState("");
  const [msg, setMsg] = useState("");

  const handleDelete = async () => {
    try {
      const res = await axios.delete(`https://backend-p0mh.onrender.com/events/${id}`);
      setMsg(res.data.msg);
    } catch {
      setMsg("Error deleting event");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Delete Event</h1>
      <input
        placeholder="Enter Event ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      /><br />
      <button onClick={handleDelete}>Delete</button>
      <p>{msg}</p>
    </div>
  );
}

export default Delete;
