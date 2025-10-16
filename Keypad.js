import React from "react";

const buttons =[
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "+", "=", 
    "sin", ("cos", ("tan", "log(", "ln(", "√(", "^", "π", "e"))
];

function Keypad({onclick, onclear, onCalculate}) {
    return(
        <div className="keypad"> {butonns.map((btn) =>(
                <button
                key={btn}
                onClick={() => btn === "=" ? onCalculate() : onClick(btn)}
                > {btn} </button>
            ))}
            <button className= "clear" onClick={onClear}>C</button>
        </div>
    );
}


export default Keypad;