import { Colors } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
    background:{
        flex: 1,
        backgroundColor: Colors.background
    },
    calculatorContainer:{
        flex: 1,
        justifyContent: 'flex-end',
        padding: 20,
        fontFamily: 'SpaceMono'
    },
    mainResults:{
        fontSize: 50,
        color: Colors.textPrimary,
        textAlign: 'right',
        fontWeight: 400
    },
    secondResults:{
        fontSize: 20,
        marginBottom: 20,
        color: Colors.textSecondary,
        textAlign: 'right',
        fontWeight: 300
    },
    row:{
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 12,
        paddingHorizontal: 10,
    },
    button:{
        height: 80,
        width: 80,
        backgroundColor: Colors.darkGray,
        borderRadius: 100,
        justifyContent: 'center',
        marginHorizontal: 10
    },
    buttonText:{
        textAlign: 'center',
        padding: 10,
        fontSize: 30,
        color: Colors.textPrimary,
        fontWeight: '300',
    }
})