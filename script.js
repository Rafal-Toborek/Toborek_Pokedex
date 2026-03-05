async function fetchData() {
  try {
    const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
    const response   = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

    if (!response.ok) {
      throw new Error("Could not fetch resource");
    }

    const data          = await response.json();
    const pokemonSprite = data.sprites.front_default;
    const imgElement    = document.getElementById("pokemonSprite");

    imgElement.src           = pokemonSprite;
    imgElement.style.display = "block";
  } catch (error) {
    console.error(error);
  }
}

function handleSearch() {
    let pokemonName = document.getElementById("pokemonName").value;
    let pokemonSprite = document.getElementById("pokemonSprite");
    let errorMessage = document.getElementById("errorMessage");
    let regex = /^[a-zA-Z]+$/;
    if (pokemonName == ""){
            errorMessage.textContent = "Please enter a Pokémon name.";
            pokemonSprite.style.display = "none";
    }
    else if(!regex.test(pokemonName)){
        errorMessage.textContent = "Pokemon name should only contain letters and -.";
        pokemonSprite.style.display = "none";
    }
    else if (pokemonName.length > 30){
        errorMessage.textContent = "Pokemon name should not exceed 30 characters.";
        pokemonSprite.style.display = "none";
    }
    else{
        errorMessage.textContent = "";
        pokemonSprite.style.display = "none";
        fetchData();
    }
    
}

const searchButton = document.getElementById("fetchButton");
searchButton.addEventListener("click", handleSearch);