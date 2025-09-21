import './card.css';
import vite from '/vite.svg'

function Card(props){
    return(
        <>
        <div className="container">
            <div className="content">
                <img src={vite} alt="default"/>
                
                <h3>ID &nbsp;: Name of Pokemon</h3>
                <p>height &nbsp;:&nbsp;</p>
                <p>Wight &nbsp;:&nbsp;</p>
                

            </div>
        </div>
        </>
    );

}

export default Card;