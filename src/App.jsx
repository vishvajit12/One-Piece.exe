import { useState } from "react";
import Navbar from "./components/Navbar";
import CharacterSlider from "./components/CharacterSlider";
import CharacterDetail from "./components/CharacterDetail";
import characters from "./data/characters";

function App() {
  const [selected, setSelected] = useState(null);
    
  const handleSearch = (searchTerm) => {
    if (searchTerm.trim() === "") {
      setSelected(null);
      return;
    }
    const foundChar = characters.find(char => 
      char.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (foundChar) {
      setSelected(foundChar);
    }
  };
// git init
// git add .
// git commit -m "Initial clean commit"
// git remote add origin https://github.com/vishvajit12/One-Piece.exe.git
// git push -u origin main --force
  return (
      <div className="flex items-center justify-center min-h-screen bg-cover bg-center" style={{
  backgroundImage: "url('public/assets/bg2.jpeg')",
  backgroundPosition: "center",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
 
}}>
     <div className="w-[95%] h-[95vh] 
                  bg-white/10 
                  backdrop-blur-xl 
                  border border-white/20 
                  rounded-3xl 
                  shadow-2xl 
                  overflow-hidden 
                  flex flex-col p-5 gap-5">
     <div className="flex-shrink-0 p-5">
    <Navbar onSearch={handleSearch} />
  </div>

      <div className="mt-5 flex-shrink-0 p-5">  
        <CharacterDetail char={selected} />
      </div>

<div className="flex-1 overflow-hidden">
    <CharacterSlider characters={characters} onSelect={setSelected} />
  </div>
  </div>
    </div>
  );
}

export default App;