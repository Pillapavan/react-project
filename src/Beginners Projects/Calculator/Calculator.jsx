    import { useState } from "react"
    import "./style.css"


    const Calculator = () => {
        const [Input,setInput] = useState("")
        const display = (value) => {
            setInput(Input+value)
        }

        const evaluate = () => {
            const ans = eval(Input)
            setInput(ans)
        }

        const clear = () => {
            setInput("")
        }

      return (
        <div className = "calculator">
            <input type="text" className="value" value={Input}/>
            <span className="clear" onClick={clear}>Ac</span>
            <span onClick={() => display('/')}>/</span>
            <span onClick={() => display('*')}>*</span>
            <span onClick={() => display('7')}>7</span>
            <span onClick={() => display('8')}>8</span>
            <span onClick={() => display('9')}>9</span>
            <span onClick={() => display('-')}>-</span>
            <span onClick={() => display('4')}>4</span>
            <span onClick={() => display('5')}>5</span>
            <span onClick={() => display('6')}>6</span>
            <span className="plus" onClick={() => display('+')}>+</span>
            <span onClick={() => display('1')}>1</span>
            <span onClick={() => display('2')}>2</span>
            <span onClick={() => display('3')}>3</span>
            <span onClick={() => display('0')}>0</span>
            <span onClick={() => display('00')}>00</span>
            <span onClick={() => display('.')}>.</span>
            <span className="equal" onClick={evaluate}>=</span>
        </div>
      )
    }
    
    export default Calculator