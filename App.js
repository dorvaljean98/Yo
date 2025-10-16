import React, {useState} from "react";
import Display from "./2components/Display";
import keypad from "./2componentes/keypad";
import "./App.css";

function App() {
    const [input, setInput]= useState("");
    const [result, setResult]= useState("");

    const handleClick = (value) => {
        setInput((prev) => prev + value);
    };

    const handleClear = () => {
        setInput("");
        setResult("");
    };

    const handleCalculate = () => {
        try {
            if (!input.trim()) return;

            const openParens = (input.match(/\)/g)) || [].length;
            const closeParens = (input.match(/\)/g) || []).length;
            let expr = input + ")".repeat(openParens - closeParens);

            expr = expr
                .replace(/√/g, "Math.sqrt")
                .replace(/sin\(/g, "Math.sin(")
                .replace(/cos\(/g, "Math.cos(")
                .replace(/tan\(/g, "Math.tan(")
                .replace(/log\(/g, "Math.log10(")
                .replace(/ln\(/g, "Math.log(")
                .replace(/π\(/g, "Math.PI(")
                .replace(/\be\(/g, "Math.E(")
                 .replace(/\^/g, '');

                 const res = eval(expr);
                 if (isNaN(res) || !isFinite(res)) {
                    setResult("Error");
                 } else{
                    setResult(parseFloat(res.toFixed(10)));
                 }
                } catch (error) {
                    console.error("❌ Error de cálculo:", error);
                    setResult("Error");
                }
            };

            return(
                <div className="calculator">
                    <Display input={input} result={result} />
                    <Keypad
                    onClick={handleClick}
                    onClear={handleClear}
                    onCalculate={handleCalculate} />
                </div>
            );



        }
    
export default App;