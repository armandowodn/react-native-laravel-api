/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View,Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import OnePage from './src/screens/OnePage';
import ProfilePage from './src/screens/user/ProfilePage';

import LoginPage from './src/screens/auth/LoginPage';
import ForgotPasswordPage from './src/screens/auth/ForgotPasswordPage';
import RegisterPage from './src/screens/auth/RegisterPage';


import PlayGroundChatContact from './src/screens/playground/chat/ContactPage';
import PlayGroundChatAreaPage from './src/screens/playground/chat/ChatAreaPage';
import PlayGroundMenuPage from './src/screens/playground/chat/MenuPage';

const Stack = createNativeStackNavigator();
function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (<NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={OnePage} options={{ headerShown: false }}/>
        <Stack.Screen name="ProfilePage" component={ProfilePage}  options={{ headerShown: false }}/>
        <Stack.Screen name="LoginPage" component={LoginPage}  options={{ headerShown: false }}/>
        <Stack.Screen name="ForgotPasswordPage" component={ForgotPasswordPage}  options={{ headerShown: false }}/>
        <Stack.Screen name="RegisterPage" component={RegisterPage}  options={{ headerShown: false }}/>
        <Stack.Screen name="PlayGroundChatContact" component={PlayGroundChatContact}  options={{ headerShown: false }}/>
        <Stack.Screen name="PlayGroundChatAreaPage" component={PlayGroundChatAreaPage}  options={{ headerShown: false }}/>
        <Stack.Screen name="PlayGroundMenuPage" component={PlayGroundMenuPage}  options={{ headerShown: false }}/>
      </Stack.Navigator>
    </NavigationContainer>);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
