import { useState } from "react";

interface Props{
    pCode:number;
    pName?:string; // pName is optional, so from App you no need to pass pName, it wont throw any error
}

const Product:React.FC<Props> = (props) => {
    const [counter, setCounter] = useState<number | string>('test');

    //js
    const handleClick = () => {
        setCounter(1)
    }
    return (
        <div>
            <div>{props.pCode} - {props.pName}</div>
            <hr />
            <h3>{counter}</h3>
            <button onClick={handleClick}>Product BTN</button>
        </div>
    )
}

export default Product;