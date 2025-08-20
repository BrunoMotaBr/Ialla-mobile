import {NavigationContainer} from '@react-navigation/native';

import {createStackNavigator} from '@react-navigation/stack';

import Menu from './janela/menu';
import TelaLogin from './janela/telalogin';

const Stack = createStackNavigator();

const App = () =>{
  return(
    <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
            <Stack.Screen name="Login" component={TelaLogin}
            options={{headerShown:false}}/>
            <Stack.Screen name="Menu" component={Menu}
            options={{headerShown:false}}/>
        </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App
