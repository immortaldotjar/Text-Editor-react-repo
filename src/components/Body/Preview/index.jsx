const Preview = ({ text }) => {
  return (
    <>
      <div className="preview">
        <p className="heading">Preview</p>
        <p>{text.length > 0 ? text : "Nothing to Preview!"}</p>
      </div>
    </>
  );
};

export default Preview;
