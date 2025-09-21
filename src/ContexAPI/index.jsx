import { createContext } from "react";

export const BioContext =  createContext();

export const BioProvider = ({children})=>{
    const myName = "Monu";
    const myAge = 24;
    return <BioContext.Provider value={{myName, myAge}}>
                    {children}
            </BioContext.Provider>
};

    // code for app.jsx
    // <BioProvider>
    //   <Home />

    //  </BioProvider>
     