import React from "react";

const EventList = ({ events, onDelete, onEdit }) => {
  return (
    <div>
      <h2>Campus Events</h2>
      {events.length === 0 ? (
        <p>No events yet</p>
      ) : (
        <ul>
          {events.map((e) => (
            <li key={e.id}>
              <h3>{e.title}</h3>
              <p>{e.date}</p>
              <p>{e.description}</p>
              <button onClick={() => onEdit(e)}>Edit</button>
              <button onClick={() => onDelete(e.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default EventList;
