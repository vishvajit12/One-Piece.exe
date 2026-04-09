const CharacterDetail = ({ char }) => {
  if (!char) {
    return (
      <div className="bg-white/10 backdrop-blur-lg border border-white/30 
                      rounded-3xl flex justify-center gap-20 mt-3 p-0.5 h-[450px]">
    
        <video
          src="/assets/TrailerOP.mp4"
          autoPlay
          loop
          muted  
         controls
          className="w-full h-full rounded-2xl object-cover"
        />

      </div>
    );
  }


  return (
    <div className="bg-white/10 backdrop-blur-lg border border-white/30 
                    rounded-3xl flex gap-20 p-8 h-[500px]">
      
      <img 
        src={char.gif} 
        className="h-full w-[40%] flex-shrink-0 rounded-2xl object-cover"
      />

      <div className="text-white flex flex-col justify-center space-y-4 px-4 md:px-8">

  <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
    {char.name}
  </h1>

  <p className="text-xl md:text-2xl opacity-70 font-medium tracking-wider">
    {char.crew}
  </p>

  <p className="mt-2 text-base md:text-lg leading-relaxed max-w-xl text-gray-200">
    {char.description}
  </p>

  <div className="mt-4 space-y-2 text-lg md:text-xl">
    <p>
      <span className="font-semibold text-gray-300">Role:</span>{" "}
      <span className="font-medium">{char.role}</span>
    </p>
    <p>
      <span className="font-semibold text-gray-300">Bounty:</span>{" "}
      <span className="font-medium text-yellow-400">{char.bounty}</span>
    </p>
  </div>

</div>
    </div>
  );
};

export default CharacterDetail;