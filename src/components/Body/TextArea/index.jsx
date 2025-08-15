import React, { useState } from "react";

const TextArea = ({ text, setText }) => {
  const [pastedText, setPastedText] = useState("");
  const onPaste = async () => {
    const clipText = await navigator.clipboard.readText();
    setText(clipText);
  };

  return (
    <>
      <p className="heading">Enter Text Below To Customize</p>
      <div className="inputs">
        <textarea onChange={(e) => setText(e.target.value)} value={text} name="text-input" id=""></textarea>
        <ul>
          <li>
            <button disabled={text.length > 0 ? false : true} onClick={() => setText(text.toUpperCase())}>
              uppercase
            </button>
          </li>
          <li>
            <button disabled={text.length > 0 ? false : true} onClick={() => setText(text.toLowerCase())}>lowercase</button>
          </li>
          <li>
            <button disabled={text.length > 0 ? false : true} onClick={() => setText("")}>clear</button>
          </li>
          <li>
            <button disabled={text.length > 0 ? false : true} onClick={() => navigator.clipboard.writeText(text)}>
              copy text
            </button>
          </li>
          <li>
            <button disabled={text.length > 0 ? false : true} onClick={() => setText(text.replace(/\s+/g, " ").trim())}>clear spaces</button>
          </li>
          <li>
            <button onClick={onPaste}>
              paste
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};

export default TextArea;
