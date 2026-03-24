import { useState, useCallback, useEffect, useRef } from "react";

export default function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "1234567890";
    if (charAllowed) str += "!@#$%^&*()_+{}[]";

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  const passwordCopy = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
    alert("Password Copied ✅");
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [passwordGenerator]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-900 to-gray-700">
      
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-xl p-6">
        
        <h1 className="text-2xl font-bold text-center text-white mb-4">
          🔐 Password Generator
        </h1>

        {/* Input + Copy */}
        <div className="flex mb-4">
          <input
            type="text"
            value={password}
            ref={passwordRef}
            readOnly
            className="w-full px-3 py-2 rounded-l-lg bg-gray-900 text-white outline-none"
          />
          <button
            onClick={passwordCopy}
            className="bg-blue-600 hover:bg-blue-700 px-4 rounded-r-lg text-white font-semibold"
          >
            Copy
          </button>
        </div>

        {/* Controls */}
        <div className="space-y-4 text-white">

          {/* Length */}
          <div>
            <label className="block mb-1">
              Length: <span className="text-orange-400">{length}</span>
            </label>
            <input
              type="range"
              min={6}
              max={50}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full cursor-pointer"
            />
          </div>

          {/* Options */}
          <div className="flex justify-between">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={numberAllowed}
                onChange={() => setNumberAllowed((prev) => !prev)}
              />
              Numbers
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={charAllowed}
                onChange={() => setCharAllowed((prev) => !prev)}
              />
              Symbols
            </label>
          </div>

          {/* Generate Button */}
          <button
            onClick={passwordGenerator}
            className="w-full bg-green-600 hover:bg-green-700 py-2 rounded-lg font-semibold"
          >
            Generate Password
          </button>

        </div>
      </div>
    </div>
  );
}