import { Text, TextProps } from 'react-native';
import { globalStyles } from '../styles/global-styles';

interface Props extends TextProps{
    variants?: 'h1' | 'h2';
}

const ThemeText = ({children, variants, ...restoProps}: Props) => {
  return (

      <Text style={[
        {color:'white', marginHorizontal:10, fontFamily: 'SpaceMono'},
        variants == 'h1' && globalStyles.mainResults,
        variants == 'h2' && globalStyles.secondResults
        ]} 
        {...restoProps}
        numberOfLines={1}
        adjustsFontSizeToFit
        >
        {children}
    </Text>

  )
}

export default ThemeText