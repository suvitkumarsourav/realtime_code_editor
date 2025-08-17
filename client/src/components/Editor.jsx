import React from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";

const Editor = ({ value, onChange }) => {
  return (
    <CodeMirror
      value={value}
      height="400px"
      extensions={[javascript()]}
      onChange={(val) => onChange(null, null, val)}
      theme="dark"
    />
  );
};

export default Editor;
