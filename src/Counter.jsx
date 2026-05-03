import { useState } from 'react'

const Counter=()=>{
    const [count, setCount] = useState(0)

    return(
        <div>
            <h1 id="count">count:{count}</h1>
            <button id ="click" onClick={()=>setCount(count+1)}>increment</button>
        </div>
    )


}

export default Counter;