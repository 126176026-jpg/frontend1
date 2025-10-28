import React, { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios.get("https://backend-p0mh.onrender.com/events")
      .then(res => setEvents(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>🎓 Campus Event List</h1>
      {events.map(e => (
        <div key={e.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px", borderRadius: "10px" }}>
          <h3>{e.eventName}</h3>
          <p><b>Date:</b> {e.date}</p>
          <p><b>Location:</b> {e.location}</p>
          <p><b>Description:</b> {e.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Home;
