const Navbar = ({ onSearch }) => {
  function btnClick() {
    alert("Welcome TO One Piece World ! Made with ❤️ by Vishvajit..!");
  }
  function btnClick2() {
    alert("Nothing happened..☠️!");
  }

  return (
      <div className="flex items-center justify-between px-8 py-5 
                bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl mb-0">
      <h1 className="text-3xl font-bold text-white font-family-[Orbitron]"> ☠️ One Piece</h1>

      <input
        type="text"
        placeholder="Search characters..."
        className="text-xl font-bold px-5 py-5 rounded-full bg-gray-100 w-1/3 outline-none transition-all duration-300 focus:scale-105"
        onChange={(e) => onSearch(e.target.value)}
      />

      <div className="flex gap-10 text-2xl text-white">
        <button onClick={btnClick}>
          <b>Menu</b>
        </button>
        <button onClick={btnClick2}>⋮</button>
      </div>
    </div>
  );
};

export default Navbar;