import { useEffect } from "react";
function Counter() {
    useEffect(() => {
        console.log("Counter Mounted");
        return () => {
            console.log("Counter Unmounted");
        };
    }, []);


    
    return (
        <div>
            <h2>Counter </h2>
        </div>
    );
}

export default Counter;