import React, { useState, useEffect } from "react";

const EventForm = ({ onSubmit, editEvent }) => {
  const [form, setForm] = useState({ title: "", date: "", description: "" });

  useEffect(() => {
    if (editEvent) setForm(editEvent);
  }, [editEvent]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ title: "", date: "", description: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input name="title" value={form.title} onChange={handleChange} placeholder="Event Title" required />
      <input name="date" value={form.date} onChange={handleChange} placeholder="Date" required />
      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description"></textarea>
      <button type="submit">{editEvent ? "Update" : "Add"} Event</button>
    </form>
  );
};

export default EventForm;
