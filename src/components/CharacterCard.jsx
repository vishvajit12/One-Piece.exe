const CharacterCard = ({ char, onClick }) => {
  return (
    <div
      onClick={() => onClick(char)}
      className={`cursor-pointer rounded-2xl text-white w-60 h-72
                  relative overflow-hidden
                  hover:scale-105 
                  hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]
                  transition-all duration-300`}
    >
      <img
        src={char.image}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>

      <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
        <h2 className="text-2xl font-bold font-sans tracking-wide">
          {char.name}
        </h2>
        <p className="text-base font-light opacity-90">{char.role}</p>
      </div>
    </div>
  );
};

export default CharacterCard;