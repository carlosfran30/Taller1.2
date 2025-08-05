import React, { useActionState } from 'react'
import { StyleSheet,Text, View } from 'react-native'

export const CounterScreen = () => {
    useActionState
  return (
    <View style={styles.container}>
        <Text style={styles.title}>Contador: xxx</Text>
    </View>
  )
}
//gestion de estilos
const styles=StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center'
    },
    title:{
        fontSize:30,
        textAlign:'center',
        top: -50
    }
});