import {View, Text, StyleSheet } from "react-native";
import { Colors } from "../../constants/colors";
import LocationPicker from "./LocationPicker";


function PlaceForm(){
    return (
        <View style={styles.container}>
        <LocationPicker/>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    fallbackText:{
        fontSize: 16,
        color: Colors.primary200
    }
})
export default PlaceForm;