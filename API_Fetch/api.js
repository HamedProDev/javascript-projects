let button = document.getElementById("loadBtn");
let output = document.getElementById("output");
let container = document.getElementById("pokemonContainer");

button.addEventListener("click", async function () {
  output.textContent = "Loading Pokémon...";

  try {
    let response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10");
    let data = await response.json();

    container.innerHTML = "";

    for (let pokemon of data.results) {
      let res = await fetch(pokemon.url);
      let details = await res.json();

      let card = document.createElement("div");
      card.style.border = "1px solid #ccc";
      card.style.padding = "10px";
      card.style.margin = "10px";
      card.style.display = "inline-block";
      card.style.textAlign = "center";

      let img = document.createElement("img");
      img.src = details.sprites.front_default;

      let name = document.createElement("h3");
      name.textContent = pokemon.name;

      card.appendChild(img);
      card.appendChild(name);

      container.appendChild(card);
    }

    output.textContent = "Pokémon loaded!";
  } catch (error) {
    output.textContent = "Error loading Pokémon";
    console.log(error);
  }
})