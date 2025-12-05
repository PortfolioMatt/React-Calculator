import React, { useState } from 'react';
import './Calculator.css';

function Calculator() {
    const [total, setTotal] = useState(0);
    const [inputValue, setInputValue] = useState('');

    const handleInputChange = (e) => {
        const value = e.target.value;
        // Only allow numbers and decimal point
        if (value === '' || /^-?\d*\.?\d*$/.test(value)) {
            setInputValue(value);
        }
    };

    const handleAddition = () => {
        if (inputValue !== '') {
            setTotal(total + parseFloat(inputValue));
            setInputValue('');
        }
    };

    const handleSubtraction = () => {
        if (inputValue !== '') {
            setTotal(total - parseFloat(inputValue));
            setInputValue('');
        }
    };

    const handleMultiplication = () => {
        if (inputValue !== '') {
            setTotal(total * parseFloat(inputValue));
            setInputValue('');
        }
    };

    const handleDivision = () => {
        if (inputValue !== '' && parseFloat(inputValue) !== 0) {
            setTotal(total / parseFloat(inputValue));
            setInputValue('');
        } else if (parseFloat(inputValue) === 0) {
            alert('Cannot divide by zero');
        }
    };

    const handleResetInput = () => {
        setInputValue('');
    };

    const handleResetResult = () => {
        setTotal(0);
    };

    const handleIncrement = () => {
        const currentValue = inputValue === '' ? 0 : parseFloat(inputValue);
        setInputValue((currentValue + 1).toString());
    };

    const handleDecrement = () => {
        const currentValue = inputValue === '' ? 0 : parseFloat(inputValue);
        setInputValue((currentValue - 1).toString());
    };

    return (
        <div className="calculator-container">
            <h1>Simple Calculator</h1>
            
            <div className="display-section">
                <div className="total-display">
                    <label>Total:</label>
                    <span className="total-value">{total}</span>
                </div>
            </div>

            <div className="input-section">
                <div className="input-with-controls">
                    <button 
                        onClick={handleDecrement} 
                        className="increment-button decrement"
                    >
                        −
                    </button>
                    <input
                        type="text"
                        value={inputValue}
                        onChange={handleInputChange}
                        placeholder="Enter a number"
                        className="number-input"
                    />
                    <button 
                        onClick={handleIncrement} 
                        className="increment-button increment"
                    >
                        +
                    </button>
                </div>
            </div>

            <div className="buttons-section">
                <button 
                    onClick={handleAddition} 
                    className="operation-button add"
                    disabled={inputValue === ''}
                >
                    + Add
                </button>
                
                <button 
                    onClick={handleSubtraction} 
                    className="operation-button subtract"
                    disabled={inputValue === ''}
                >
                    - Subtract
                </button>
                
                <button 
                    onClick={handleMultiplication} 
                    className="operation-button multiply"
                    disabled={inputValue === ''}
                >
                    × Multiply
                </button>
                
                <button 
                    onClick={handleDivision} 
                    className="operation-button divide"
                    disabled={inputValue === ''}
                >
                    ÷ Divide
                </button>
            </div>

            <div className="reset-section">
                <button 
                    onClick={handleResetInput} 
                    className="reset-button reset-input"
                >
                    Reset Input
                </button>
                <button 
                    onClick={handleResetResult} 
                    className="reset-button reset-result"
                >
                    Reset Result
                </button>
            </div>
        </div>
    );
}

export default Calculator;
