import pokemonJSON from "../../data/pokemon.json";
import "./pokemonList.css";


function PokemonList() {
  const [pokemons] = useState(pokemonJSON);
  const [filterPokemons, setFilterPokemons] = useState(pokemonJson);

  const handleSearch = (e) => {
  let search = pokemons.filter((item) => {
    return item.name.toLowerCase().includes(e.target.value);
  });

  setFilterPokemons(search);
};

  return (
    <div>
        <input
  type="text"
  placeholder="cari pokemon..."
  className="search"
  onChange={handleSearch}
/>
      <div className="list-pokemon">
  {filterPokemons.length == 0 ? (
    <div>data tidak ditemukan</div>
  ) : (
    filterPokemons.map((item) => (
      <pokemonItem 
        key={item.id} 
        pokemon={item} 
      />
    ))
  )}
</div>
    </div>
  );
}
export default PokemonList; 