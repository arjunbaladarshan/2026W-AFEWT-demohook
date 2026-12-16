import { createContext, useContext, useEffect, useState } from "react";
import "./App.css";

const NameContext = createContext();
const ThemeContext = createContext();

function D() {
  const { name } = useContext(NameContext);

  return (
    <>
      <div className="border border-primary p-2">
        D
        <br />
        Hello from {name}
      </div>
    </>
  );
}

function C() {
  return (
    <>
      <div className="border border-info p-2">
        C
        <D />
      </div>
    </>
  );
}

function B() {
  const { setName } = useContext(NameContext);
  return (
    <>
      <div className="border border-danger p-2">
        B
        <button
          onClick={() => {
            setName("bala");
          }}
          className="btn btn-danger"
        >
          Change
        </button>
        <C />
      </div>
    </>
  );
}

function A() {
  return (
    <>
      <div className="border border-warning p-2">
        A
        <B />
      </div>
    </>
  );
}

function App() {
  const [name, setName] = useState("arjun");
  const roll = 101;
  return (
    <>
      <NameContext.Provider value={{ name, roll, setName }}>
        <div className="border border-primary p-2">
          App
          <A />
        </div>
      </NameContext.Provider>
    </>
  );
}

export default App;
