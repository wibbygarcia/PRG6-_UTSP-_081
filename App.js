import React from 'react';
import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from './pages/LoginScreen';
import DashboardScreen from './pages/DashboardScreen';
import SapiScreen from './pages/SapiScreen';
import DombaScreen from './pages/DombaScreen';
import KambingScreen from './pages/KambingScreen';
import DetailScreen from './pages/DetailScreen';

const Stack = createStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="LoginScreen"
                screenOptions={{ headerShown: false }}
            >
                <Stack.Screen name="LoginScreen" component={LoginScreen} />
                <Stack.Screen name="DashboardScreen" component={DashboardScreen} />
                <Stack.Screen name="SapiScreen" component={SapiScreen} />
                <Stack.Screen name="DombaScreen" component={DombaScreen} />
                <Stack.Screen name="KambingScreen" component={KambingScreen} />
                <Stack.Screen name="DetailScreen" component={DetailScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
