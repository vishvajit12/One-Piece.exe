import CharacterCard from "./CharacterCard";

const CharacterSlider = ({ characters, onSelect }) => {
  return (
    <div className="h-full overflow-x-auto overflow-y-hidden">
      <div className="flex gap-6 p-5 w-max">
        {characters.map((char) => (
          <CharacterCard key={char.id} char={char} onClick={onSelect} />
        ))}
      </div>

    </div>
  );
};

export default CharacterSlider;