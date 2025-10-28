import React, { useEffect, useState } from "react";
import api from "./api";
import EventForm from "./components/EventForm";
import EventList from "./components/EventList";

const App = () => {
  const [events, setEvents] = useState([]);
  const [editEvent, setEditEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchEvents = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get("/events");
      setEvents(res.data);
    } catch (err) {
      console.error("fetchEvents error:", err);
      setError("Failed to load events. Make sure backend is running at http://localhost:5000");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleSubmit = async (event) => {
    setError(null);
    try {
      if (editEvent) {
        await api.put(`/events/${editEvent.id}`, event);
        setEditEvent(null);
      } else {
        await api.post("/events", event);
      }
      await fetchEvents();
    } catch (err) {
      console.error("handleSubmit error:", err);
      setError("Could not save event. Check network or server logs.");
    }
  };

  const handleDelete = async (id) => {
    setError(null);
    try {
      await api.delete(`/events/${id}`);
      fetchEvents();
    } catch (err) {
      console.error("handleDelete error:", err);
      setError("Could not delete event.");
    }
  };

  return (
    <div className="App" style={{ maxWidth: 800, margin: "40px auto", padding: 20 }}>
      <h1>🎓 Campus Event Management System</h1>

      {error && (
        <div style={{ background: "#ffe6e6", color: "#800", padding: 10, borderRadius: 6 }}>
          {error}
        </div>
      )}

      <EventForm onSubmit={handleSubmit} editEvent={editEvent} />

      {loading ? (
        <p>Loading events…</p>
      ) : (
        <EventList events={events} onDelete={handleDelete} onEdit={(e) => setEditEvent(e)} />
      )}
    </div>
  );
};

export default App;
