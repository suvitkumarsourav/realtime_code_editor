import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

const Home = () => {
  const [roomId, setRoomId] = useState("");
  const navigate = useNavigate();

  // function to create a new room
  const createRoom = () => {
    const id = uuidv4(); // generate unique room id
    navigate(`/editor/${id}`);
  };

  // function to join an existing room
  const joinRoom = () => {
    if (roomId.trim() !== "") {
      navigate(`/editor/${roomId}`);
    } else {
      alert("Please enter a Room ID!");
    }
  };

  return (
    <div className="container">
      <h2>Realtime Code Editor</h2>

      <button onClick={createRoom}>Create Room</button>

      <input
        type="text"
        placeholder="Enter Room ID"
        value={roomId}
        onChange={(e) => setRoomId(e.target.value)}
      />

      <button onClick={joinRoom}>Join Room</button>
    </div>
  );
};

export default Home;
