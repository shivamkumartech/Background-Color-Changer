import { useState } from "react";

function App() {
  const [color, setColor] = useState("DarkSlateGray");

  const colors = [
    { name: "Red", value: "red" },
    { name: "Green", value: "green" },
    { name: "Pink", value: "pink" },
    { name: "Olive", value: "olive" },
    { name: "Yellow", value: "yellow" },
    { name: "Purple", value: "purple" },
    { name: "Lavender", value: "lavender" },
    { name: "Salmon", value: "salmon" },
    { name: "Khaki", value: "khaki" },
    { name: "Magenta", value: "magenta" },
    { name: "Rosy Brown", value: "rosybrown" },
    { name: "Silver", value: "silver" },
  ];

  return (
    <div
      className="w-full h-screen duration-200"
      style={{ backgroundColor: color }}
    >
      <div className="fixed flex flex-wrap justify-center bottom-20 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => setColor(color.value)}
              className="outline-none px-4 py-1 rounded-full text-black shadow-lg"
              style={{ backgroundColor: color.value }}
            >
              {color.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;