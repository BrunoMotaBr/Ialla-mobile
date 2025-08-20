import {NavigationIndependentTree} from '@react-navigation/native' 
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs' 

import LerQRCode from './lerqrcode';
import QRCode from './qrcode'
import Home from './home'

const Tab = createBottomTabNavigator();

const Menu = () => {
   return(
    <NavigationIndependentTree>
          <Tab.Navigator initialRouteName="Home">
                <Tab.Screen name="Ler QR Code" component={LerQRCode} options={{headerShown:false}}/>
                <Tab.Screen name="Home" component={Home} options={{headerShown:false}}/>
                <Tab.Screen name="QR Code" component={QRCode} options={{headerShown:false}}/>
          </Tab.Navigator>
      </NavigationIndependentTree>
   )
}

export default Menu
