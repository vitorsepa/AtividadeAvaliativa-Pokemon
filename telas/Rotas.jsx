import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SplashScreens from "./SplashScreens";
import Bulbassauro from "./Bulbassauro";
import Charmander from "./Charmander";
import Squirtle from "./Squirtle";
import Pokemons from "./Pokemons";

const Stack = createNativeStackNavigator();

export default function Rotas(){
    return (
        <Stack.Navigator initialRouteName="SplashScreens">
            <Stack.Screen name="SplashScreens" component={SplashScreens} options={{headerShown: false}}/>
            <Stack.Screen name="Pokemons" component={Pokemons} options={{headerShown: false}}/>
            <Stack.Screen name="Bulbassauro" component={Bulbassauro} />
            <Stack.Screen name="Charmander" component={Charmander} /> 
            <Stack.Screen name="Squirtle" component={Squirtle} />                                               
        </Stack.Navigator>
    );
}