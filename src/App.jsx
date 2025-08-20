import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false); // ✅ new state

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*(){}<>[]?~";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  const copypasswordToClipBoard = () => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 100);
    window.navigator.clipboard.writeText(password);

    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <div
      className="w-full max-w-md mx-auto shadow-xl rounded-2xl px-6 py-3 my-8 
             bg-gradient-to-tr from-purple-700 via-pink-600 to-orange-500 
             text-white font-mono"
    >
      <h1 className="text-white text-center my-3 pt-2 pb-2 font-bold uppercase">
        Password Generator
      </h1>

      {/* Password box */}
      <div className="flex shadow rounded-lg overflow-hidden mb-4 bg-white text-black">
        <input
          type="text"
          value={password}
          id="password"
          placeholder="Password"
          className="outline-none w-full py-1 px-3 selection:bg-gray-300"
          readOnly
          ref={passwordRef}
        />
        <button
          onClick={copypasswordToClipBoard}
          className="bg-blue-700 text-white px-3 py-1 rounded-md hover:bg-green-500 transition-colors cursor-pointer"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {/* Controls */}
      <div className="flex text-sm gap-x-2 flex-wrap">
        <div className="flex items-center gap-x-1 mb-3">
          <input
            type="range"
            min={8}
            max={100}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full cursor-pointer accent-blue-700"
          />
        </div>
        <label>Length: {length}</label>

        <div className="flex items-center gap-x-1 mb-3">
          <input
            type="checkbox"
            checked={numberAllowed}
            id="numberInput"
            onChange={() => setNumberAllowed((prev) => !prev)}
            className="accent-green-500"
          />
          <label htmlFor="numberInput">Numbers</label>
        </div>

        <div className="flex items-center gap-x-1 mb-3">
          <input
            type="checkbox"
            checked={charAllowed}
            id="characterInput"
            onChange={() => setCharAllowed((prev) => !prev)}
            className="accent-pink-500"
          />
          <label htmlFor="characterInput">Symbols</label>
        </div>
      </div>
    </div>
  );
}

export default App;
