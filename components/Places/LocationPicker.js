import { Button, View, StyleSheet, Text, Alert, Image } from "react-native";
import { Colors } from "../../constants/colors";
import {getCurrentPositionAsync, PermissionStatus, useForegroundPermissions} from 'expo-location';
import { useState } from "react";
import { getMapPreview } from "../../util/location";
import { useNavigation } from "@react-navigation/native";


function LocationPicker() {
    const [pickedLocation, setPickedLocation] = useState();

    const navigation = useNavigation();

    const [locationPermissionInformation, requestPermssion] = useForegroundPermissions();

    async function verfiyPermissions(){
        if(locationPermissionInformation.status === PermissionStatus.UNDETERMINED){
            const permissionRespose = await requestPermssion();
            return permissionRespose.granted;
        }
        if(locationPermissionInformation.status === PermissionStatus.DENIED){
            Alert.alert(
                'Insuffcient Permission!',
                'You need to grant location permission to use this app.'
            );
            return false;
        }
        return true;
    }

    async function getLocationHandler() {
        const hasPermission = await verfiyPermissions();
        if(!hasPermission){
            return;
        }
        const location = await getCurrentPositionAsync();
        setPickedLocation({
            lat: location.coords.latitude,
            lng: location.coords.longitude
        })
        
    }
    function pickonMapHandler(){
        navigation.navigate('Map')
    }
        let locationPreview = <Text>No location picked yet.</Text>

        if(pickedLocation){
            locationPreview = (
                <Image style={styles.image} source={{uri: getMapPreview(pickedLocation.lat, pickedLocation.lng),}}></Image>
            );
        }
    return (
        <View >
            <View style={styles.mapPreview}>
                {locationPreview}
            </View>
            <View style={styles.actions}>
                <Button title="Locate User" onPress={getLocationHandler}></Button>
                <Button title="Pick on Map" onPress={pickonMapHandler}></Button>
            </View>
        </View>
    )
}

export default LocationPicker;

const styles = StyleSheet.create({
    mapPreview:{
        width: 350,
        height: 250,
        marginVertical:8,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 4,
        backgroundColor: Colors.primary100,
        overflow: 'hidden'
    },
    actions:{
        gap: 5,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center'
    },
    image:{
        width: "100%",
        height: "100%"
    }
})