import { useEffect, useState } from "react";
import Input from "./Input";
import cities from "./cities.json";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [hint, setHint] = useState([]);
  useEffect(() => {
    if (inputValue === "") {
      setHint([]);
    } else {
      setHint(cities.filter((e) => e.indexOf(inputValue) === 0));
    }
  }, [inputValue]);
  const handleChange = (e) => {
    setInputValue(e.target.value);
  };
  return <Input hint={hint} handleChange={handleChange} />;
}

export default App;
