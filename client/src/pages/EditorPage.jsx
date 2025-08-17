import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import io from "socket.io-client";
import Editor from "../components/Editor.jsx";  // ✅ correct place for this import

const socket = io("http://localhost:5000");

const EditorPage = () => {
  const { roomId } = useParams();
  const [code, setCode] = useState("// Start coding...");

  useEffect(() => {
    socket.on("code-change", (newCode) => {
      setCode(newCode);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const handleChange = (editor, data, value) => {
    setCode(value);
    socket.emit("code-change", value);
  };

  return (
    <div>
      <h2>Room ID: {roomId}</h2>
      <Editor value={code} onChange={handleChange} />
    </div>
  );
};

export default EditorPage;
