// objeto.types
const fragmento = document.createDocumentFragment();
const main = document.querySelector("main");
const template = document.createElement("template");
main.innerHTML = "";

const apiRequest = async () => { // función asíncrona para hacer la petición a la API de pokémon

    for (let i = 1; i <= 151; i++) { // la api tiene 151 pokemons, por eso el bucle va desde 1 hasta 151
        try {

    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`); // cada pokemon tiene su propia url, por eso se hace un bucle para recorrer cada pokemon y hacer la petición a su url

    const data = await respuesta.json(); // se obtiene la data de cada pokemon en formato json

    if(data) paintPokemon(data); // pintar cada pokemon con su data 

        } catch (error) { // si hay un error en la petición, se muestra en consola
            console.log('Error en la petición:', error); // se puede mostrar un mensaje de error en el DOM, pero por ahora solo se muestra en consola
        }
    }

 
    
};

const paintPokemon = (data) => {

    try { // función para pintar cada pokemon en el DOM, recibe la data de cada pokemon como parámetro


        if (data) { // si la data existe, se pinta el pokemon


           template.innerHTML = `
                   <div class="card">
                        <img 
                        loading="lazy"
                        class="card_img"                        
                         src=${data.sprites.other.dream_world.front_default} 
                         alt=${data.name}>


                        <h2 class="card_title">${data.name}</h2>



                        <div class="types"> ${
                            data.types.map(type => {

                            //nombre de cada tipo de pokemon, se recorre el array de tipos y se pinta cada tipo en un div
                            const typePokemon = type.type.name;

                            return `<span class="pokemon-type-span pokemon-type-${typePokemon}">${typePokemon}</span>` // se pinta cada tipo de pokemon en un div con su nombre y su clase para darle estilo
                            }).join('')

                              }
                                </div>
                        <!-- HABILIDADES -->
                       <div class="abilities">
                        <p class="abilities-title">Habilidades</p>

                        ${
                        data.abilities.map(ability => {
                        return `<span class="pokemon-ability-span">
                        ${ability.ability.name}
                        </span>`;
                        }).join('')
                            }
            
                        </div>

                        <!-- INFO -->
                        <div class="info">
                        <p><strong>Altura:</strong> ${data.height / 10} m</p>
                        <p><strong>Peso:</strong> ${data.weight / 10} kg</p>
                        </div>

                        <!-- STATS 🔥 -->
                        <div class="stats">
                        ${
                        data.stats.map(stat => {
                        return `
                        <div class="stat">
                        <span>${stat.stat.name}</span>
                        <span>${stat.base_stat}</span>
                        </div>
                            `;
                         }).join('')
                     }      

                    </div>


                     </div>
                 `;

            const cloneTemplate = template.content.cloneNode(true);  // se clona el template para cada pokemon, para no modificar el template original
            fragmento.appendChild(cloneTemplate); // se añade el clone del template al fragmento
            main.appendChild(fragmento);
            
           
        }


        } catch (error) { // si hay un error al pintar el pokemon, se muestra en consola
            console.log('Error al pintar el pokemon:', error); // se puede mostrar un mensaje de error en el DOM, pero por ahora solo se muestra en consola
        }
           
    
};

const paintPokemonForType = async (btnId) => {
  
    
    console.log(btnId); // se muestra en consola el evento para saber qué tipo de pokemon se ha clickeado
    // id del tipo de pokemon clickeado, se obtiene el id del botón clickeado para saber qué tipo de pokemon se ha clickeado
    main.innerHTML = ""; // se limpia el main para pintar solo los pokemons del tipo clickeado

    try {

    for (let i = 1; i <= 151; i++) { // la api tiene 151 pokemons, por eso el bucle va desde 1 hasta 151
        

    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`); // cada pokemon tiene su propia url, por eso se hace un bucle para recorrer cada pokemon y hacer la petición a su url
            
    const data = await respuesta.json(); // se obtiene la data de cada pokemon en formato json

        if(data) {

        console.log(data); // se muestra en consola la data de cada pokemon para saber qué tipo de pokemon tiene cada uno
        const typePokemon = data.types.map(type => type.type.name); // se obtiene el nombre de cada tipo de pokemon, se recorre el array de tipos y se obtiene el nombre de cada tipo
        console.log(typePokemon); // se muestra en consola el nombre de cada tipo de pokemon para saber qué tipo de pokemon tiene cada uno


            if (btnId === "all") { // si el botón clickeado es el de "all", se pintan todos los pokemons
                paintPokemon(data); // se pinta el pokemon con su data
            } else if (typePokemon.includes(btnId)) { // si el botón clickeado es un tipo de pokemon, se pintan solo los pokemons de ese tipo
                paintPokemon(data); // se pinta el pokemon con su data
    
            }

        }

    }

        }catch (error) { // si hay un error en la petición, se muestra en consola
            console.log(error); // se puede mostrar un mensaje de error en el DOM, pero por ahora solo se muestra en consola
        }
};

document.addEventListener("DOMContentLoaded", () => {
    apiRequest();
});

document.addEventListener("click", (event) => {
       
    const btn = event.target.closest('.btn-types');

    if (!btn) return;

    paintPokemonForType(btn.id);
});

