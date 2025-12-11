import { ref } from 'vue';

interface Pokemon { /* para darles tipos a los atributos */
    name: string;
    url: string;
    id?: number;
}
export function usepokemons(){
    const pokemonList = ref<Pokemon[]>([]); // arreglo vacio de pokemones para guardarlos, tiene un ref para que sea reactivo
    const loading = ref(false);

    async function Cargapokemons() {
        loading.value = true;
        const datos = await fetch('https://pokeapi.co/api/v2/pokemon?limit=5');
        const datosJson = await datos.json();
        pokemonList.value = datosJson.results; /*se usa value porque es una variable reactiva*/
        console.log(datos);
        loading.value = false;
    }
    const {data, pending, error, refresh} = useFetch('https://pokeapi.co/api/v2/pokemon/?limit=5')
    return { 
        Cargapokemons, 
        data, 
        loading, 
        error, 
        pokemonList,
        refresh 
    }
};

