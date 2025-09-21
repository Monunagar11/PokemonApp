import { useContext } from "react";
import { BioContext } from ".";

function Home(){
    const myName = useContext(BioContext);
    return(<>
     <p>contexAPI {myName}</p>
    </>
    );
};

export default Home;