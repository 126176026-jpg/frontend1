import React, { useState } from "react";
import axios from "axios";

function Add() {
  const [msg, setMsg] = useState("");
  const [event, setEvent] = useState({
    eventName: "",
    date: "",
    location: "",
    description: ""
  });

  const handleAdd = async () => {
    try {
      const res = await axios.post("https://backend-p0mh.onrender.com/events", event);
      setMsg(res.data.msg);
      setEvent({ eventName: "", date: "", location: "", description: "" });
    } catch {
      setMsg("Error adding event");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Add Event</h1>
      <input
        placeholder="Event Name"
        value={event.eventName}
        onChange={(e) => setEvent({ ...event, eventName: e.target.value })}
      /><br />
      <input
        type="date"
        value={event.date}
        onChange={(e) => setEvent({ ...event, date: e.target.value })}
      /><br />
      <input
        placeholder="Location"
        value={event.location}
        onChange={(e) => setEvent({ ...event, location: e.target.value })}
      /><br />
      <textarea
        placeholder="Description"
        value={event.description}
        onChange={(e) => setEvent({ ...event, description: e.target.value })}
      /><br />
      <button onClick={handleAdd}>Add Event</button>
      <p>{msg}</p>
    </div>
  );
}

export default Add;
