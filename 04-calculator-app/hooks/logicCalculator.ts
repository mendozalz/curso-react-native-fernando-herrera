import { useEffect, useRef, useState } from 'react'

enum Operator{
    sum = '+',
    rest = '-',
    mult = 'x',
    divd = '÷'
}

export const useCalculator = () =>{
    const [formula, setFormula] = useState('0')
    const [number, setNumber] = useState('0')
    const [prevNumber, setprevNumber] = useState('0')
    const lastOperation = useRef<Operator | undefined>(undefined);

    useEffect(() => {
        if(lastOperation.current){
            const firtFormula = formula.split(' ').at(0)
            setFormula(`${firtFormula} ${lastOperation.current} ${number}`)
        }else{
            setFormula(number)
        }
    }, [number]);

    useEffect(() => {
        const subResult = calculation();
        setprevNumber(`${subResult}`);
    }, [formula]);

    const clean = ()=>{
        setNumber('0');
        setFormula('0');
        setprevNumber('0');
        lastOperation.current = undefined;
    }

    const toggleSign = () =>{
        if(number.includes('-')){
            return setNumber(number.replace('-', ''))
        }

        setNumber('-' + number)
    }

    const del = () =>{
        let current = '';
        let temporalNum = number;

        if(number.includes('-')){
            current = '-';
            temporalNum = number.substring(1)
        }

        if(temporalNum.length > 1){
            return setNumber(current + temporalNum.slice(0, -1))
        }

        setNumber('0')

    }

    const setLastNumber = () =>{
        calculatorResult();
        if(number.endsWith('.')){
            setprevNumber(number.slice(1,-1))
        }
        setprevNumber(number)
        setNumber('0')
    }

    const divide = () =>{
        setLastNumber();
        lastOperation.current = Operator.divd
    }

    const mult = () =>{
        setLastNumber();
        lastOperation.current = Operator.mult
    }

    const sum = () =>{
        setLastNumber();
        lastOperation.current = Operator.sum
    }

    const rest = () =>{
        setLastNumber();
        lastOperation.current = Operator.rest
    }

    // Logica del resultado

    const calculation = () =>{
        const [val1, operator, val2] = formula.split(' ')

        const num1 = Number(val1);
        const num2 = Number(val2)

        if(isNaN(num2)) return num1;

        switch(operator){
            case Operator.divd:
                return num1 / num2;
            
            case Operator.mult:
                return num1 * num2;

            case Operator.sum:
                return num1 + num2;

            case Operator.rest:
                return num1 - num2;

            default:
                throw new Error(`Operación no valida para el operador ${operator}`);
        }
    }

    // Mostrando el resultado en la pantalla superior

    const calculatorResult = () =>{
        const result = calculation();
        setFormula(`${result}`)

        lastOperation.current = undefined
        setprevNumber('0')
    }

    const buildNumber = (numberString: string) => {

        // Vierificación de si cero existe o el punto decimal
        if (number.includes('.') && numberString == '.') return;

        if (number.startsWith('0') || number.startsWith('-0')) {
            if(numberString == '.') return setNumber(number + numberString);

            if(numberString == '0' && number.includes('.')){
                return setNumber(number + numberString);
            }

            // Limpiar el cero cuando se inicializa un numero distinto a cero
            if(numberString !== '0' && !number.includes('.')){
                return setNumber(numberString);
            }

            // Evitar ceros repetidos si se inicializa cero
            if(numberString == '0' && !number.includes('.')){
                return
            }
        }
        setNumber(number + numberString);
    };

    return {
        // Props
        formula,
        number,
        prevNumber,
        
        // Metodos
        buildNumber,
        clean,
        toggleSign,
        del,
        divide,
        mult,
        sum,
        rest,
        calculation,
        calculatorResult
    }
}