const Summary = ({ text }) => {
  const words = text.length > 0 ? text.split(" ").length : [];
  const wpm = 200;
  
  return (
    <>
      <div className="summary">
        <p className="heading">Your Text Summary</p>
        <p>
          {words > 0 ? words : 0} Words and {text.length} Characters
        </p>
        <p>{(text.length / wpm).toFixed(2)} Minutes To Read</p>
      </div>
    </>
  );
};

export default Summary;
