import 'react-native-gesture-handler';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { NativeStackNavigationOptions } from '@react-navigation/native-stack';


import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';


export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

const screenOptions: NativeStackNavigationOptions = {
  headerStyle: { 
    backgroundColor: '#1e1e1e' 
  },
  headerTintColor: '#ffffff',
  headerTitleStyle: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  contentStyle: { 
    backgroundColor: '#121212' 
  },
  headerBackTitle: '', 
  headerShadowVisible: false, 
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={screenOptions}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ 
          headerShown: false 
        }}
      />
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
        options={{ 
          headerShown: false 
        }}
      />
    </Stack.Navigator>
  );
};

export default AuthStack;