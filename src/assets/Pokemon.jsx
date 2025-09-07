import { useState } from "react";
import { useEffect } from "react";
import { PokemonCard } from "../PokemonCard";

export const Pokemon = () => { 

    const [pokemonData, setPokemonData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, SetError] = useState(null)
    const [search, setSearch] = useState("")

    const API = "https://pokeapi.co/api/v2/pokemon?limit=50";

    const FetchPokemon = async () => {
        try {
            const res = await fetch(API);
            const data = await res.json();
            // console.log(data.results[0].url);
            // console.log(data.results)

            const PokemonData = data.results.map(async (curPoki) => {
                // console.log(curPoki.url)

                const res = await fetch(curPoki.url);
                const data = await res.json();
                return data;
            })


            // console.log(PokemonData)


            const deatilResponse = await Promise.all(PokemonData);
            console.log(deatilResponse);
            setPokemonData(deatilResponse);
            setLoading(false)
        } catch (error) {
            console.log(error)
            setLoading(false);
            SetError(error)
        }
    }


    useEffect(() => {
        FetchPokemon()
        return () => {

        };
    }, []);



    //search Functionality

    const searchData = pokemonData.filter((curPokemon) =>
    curPokemon.name.toLowerCase().includes(search.toLowerCase())
  );





    if (loading) {
        return <>
            <div>
                <h1>Loading...</h1></div></>
    }

    if (error) {
        return <>
            <div>
                <h1>{error.message}</h1>
            </div>
        </>
    }

    return <>
        <section className="container">
            <header>
                <h1> Lets Catch Pokémon</h1>
            </header>
            <div className="pokemon-search">
                <input type="text"
                    placeholder="search Pokemon"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)} />
            </div>

        </section>
        <div>
            <ul className="cards">
                {

                    searchData.map((curEle) => {
                        return <PokemonCard key={curEle.id} pokemonData={curEle} />
                    })
                }


            </ul>
        </div>
    </>
};