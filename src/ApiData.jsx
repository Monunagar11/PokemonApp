import React, { useState, useEffect } from 'react';

function ApiData() {
    const [data, setData] = useState(null);
    const API = "https://pokeapi.co/api/v2/pokemon/ditto";

    const fetchData = async () => {
        try {
            const res = await fetch(API);
            const Data = await res.json();
            setData(Data); // Save fetched data to state
            console.log(Data); // Log the data
        } catch (error) {
            console.error("Error fetching data:", error); // Handle errors
        }
    };

    useEffect(() => {
        fetchData(); // Call fetchData when the component mounts
    }, []); // Empty dependency array ensures this runs only once

    return (
        <>
            <h1>API Data</h1>
            {data ? (
                <div>
                    <h2>Name: {data.name}</h2>
                    <p>Base Experience: {data.base_experience}</p>
                    <p>Height: {data.height}</p>
                    <p>Weight: {data.weight}</p>
                </div>
            ) : (
                <p>Loading data...</p>
            )}
        </>
    );
}

export default ApiData;