import { useMemo, useState } from "react";


const Count = () => {

    const [count, setCount] = useState(0);
    const [text, setText] = useState('');

    const expensiveCalculation = (num) => {
        console.log("Calculating...");

        let result = 0;

        for (let i = 0; i < 1000000000; i++) {
            result += i;
        }

        return result + num;
    };

    const total = useMemo(() => {
        return expensiveCalculation(count);
    }, []);

    return (
        <>
            <h2>Total: {total}</h2>
            <h3>Count: {count}</h3>
            <button onClick={() => setCount(total)}>Click</button>
            <input onChange={(e) => setText(e.target.value)} />
        </>
    )
}
export default Count