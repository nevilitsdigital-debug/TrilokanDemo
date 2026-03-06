import React from "react";
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import UserList from "../screens/userList/UserList";
import UserDetails from "../screens/userDetails/UserDetails";

const Stack = createNativeStackNavigator();

const NavigationMainContainer = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{
                headerShown: false
            }}>
                <Stack.Screen name="UserList" component={UserList} />
                <Stack.Screen name="UserDetails" component={UserDetails} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default NavigationMainContainer