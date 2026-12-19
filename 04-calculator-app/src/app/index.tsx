import { Colors } from '@/constants/theme'
import { View } from 'react-native'
import CalculatorBoton from '../../components/CalculatorBotton'
import ThemeText from '../../components/ThemeText'
import { useCalculator } from '../../hooks/logicCalculator'
import { globalStyles } from '../../styles/global-styles'

const CalculatorApp = () => {

  const {buildNumber, formula, clean, toggleSign, del, prevNumber, divide, mult, sum, rest, calculation, calculatorResult} = useCalculator();

  return (
    <View style={globalStyles.calculatorContainer}>
        {/* Resultados */}
        <View>
          <ThemeText
          variants='h1'
          >{formula}</ThemeText>

          {
            formula == prevNumber ? (
            <ThemeText
              variants='h2'
              > </ThemeText>
            ):(
              <ThemeText
              variants='h2'
              >{prevNumber}</ThemeText>
            )
          }

        </View>
        {/* Botones 1ra Fila*/}
        <View style={globalStyles.row}>
        <CalculatorBoton 
        label='C' 
        color={Colors.lightGray}
        blackText={true}
        onPress={clean} />

        <CalculatorBoton 
        label='+/-' 
        color={Colors.lightGray}
        blackText={true}
        onPress={toggleSign} />

        <CalculatorBoton 
        label='del' 
        color={Colors.lightGray}
        blackText={true}
        onPress={del} />

        <CalculatorBoton 
        label='÷' 
        color={Colors.orange}
        onPress={divide} />
        </View>
        {/* Botones 2da Fila*/}
        <View style={globalStyles.row}>
        <CalculatorBoton 
        label='7' 
        onPress={()=>buildNumber('7')} />

        <CalculatorBoton 
        label='8' 
        onPress={()=>buildNumber('8')} />

        <CalculatorBoton 
        label='9' 
        onPress={()=>buildNumber('9')} />

        <CalculatorBoton 
        label='x' 
        color={Colors.orange}
        onPress={mult} />
        </View>
        {/* Botones 3ra Fila*/}
        <View style={globalStyles.row}>
        <CalculatorBoton 
        label='4'
        onPress={()=>buildNumber('4')} />

        <CalculatorBoton 
        label='5'
        onPress={()=>buildNumber('5')} />

        <CalculatorBoton 
        label='6'
        onPress={()=>buildNumber('6')} />

        <CalculatorBoton 
        label='-' 
        color={Colors.orange}
        onPress={rest} />
        </View>
        {/* Botones 4ta Fila*/}
        <View style={globalStyles.row}>
        <CalculatorBoton 
        label='1'
        onPress={()=>buildNumber('1')} />

        <CalculatorBoton 
        label='2'
        onPress={()=>buildNumber('2')} />

        <CalculatorBoton 
        label='3'
        onPress={()=>buildNumber('3')} />

        <CalculatorBoton 
        label='+' 
        color={Colors.orange}
        onPress={sum} />
        </View>
        {/* Botones 5ta Fila*/}
        <View style={[globalStyles.row, {marginBottom: 40}]}>
        <CalculatorBoton 
        label='0' 
        btnDouble
        onPress={()=>buildNumber('0')} />

        <CalculatorBoton 
        label='.' 
        onPress={()=>buildNumber('.')} />

        <CalculatorBoton 
        label='=' 
        color={Colors.orange}
        onPress={calculatorResult} />
        </View>
    </View>
  )
}

export default CalculatorApp