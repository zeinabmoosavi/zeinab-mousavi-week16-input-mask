const Input = ({ handleChange, hint }) => {
  return (
    <div className="input">
      <label htmlFor="input">{hint[0]}</label>
      <input type="text" id="input" onChange={handleChange} />
    </div>
  );
};

export default Input;
