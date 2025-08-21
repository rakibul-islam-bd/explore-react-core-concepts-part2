import { useState } from "react"

export default function Counter(){
    const [count, setCount] = useState(0)
    

    const handleIncrease = () =>{
        const countIncrease = count +1;
        setCount(countIncrease);
    }

    const handleDecrease = () =>{
            setCount(count - 1);
        }
    const counterStyle={
        border: '8px solid yellow',
        borderRadius: '10px',
        padding: '15px',
        margin: '15px'
    }
    return (
      <div style={counterStyle}>
        <h3>Counter : {count} </h3>
        <button onClick={handleIncrease}>Increase</button>
        <button onClick={handleDecrease}>Decrease</button>
      </div>
    );
}