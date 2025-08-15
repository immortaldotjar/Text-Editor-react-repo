import React, { useState } from "react";
import TextArea from "./TextArea";
import Preview from "./Preview";
import Summary from "./Summary";

const NavigationBar = () => {
  const [text, setText] = useState("");
  return (
    <>
      <div className="body">
        <TextArea text={text} setText={setText} />
        <Summary text={text} />
        <Preview text={text} />
      </div>
    </>
  );
};

export default NavigationBar;
