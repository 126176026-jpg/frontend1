import React, { useState } from "react";
import axios from "axios";

function Update() {
  const [msg, setMsg] = useState("");
  const [event, setEvent] = useState({
    id: "",
    eventName: "",
    date: "",
    location: "",
    description: ""
  });

  const handleUpdate = async () => {
    try {
      const res = await axios.put(`https://backend-p0mh.onrender.com/events/${event.id}`, event);
      setMsg(res.data.msg);
    } catch {
      setMsg("Error updating event");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Update Event</h1>
      <input
        placeholder="Event ID"
        value={event.id}
        onChange={(e) => setEvent({ ...event, id: e.target.value })}
      /><br />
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
      <button onClick={handleUpdate}>Update</button>
      <p>{msg}</p>
    </div>
  );
}

export default Update;
