import "react-native-gesture-handler";
import * as React from "react";
import { Button, Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import {
  createStackNavigator,
  type StackScreenProps,
} from "@react-navigation/stack";

type Routes = {
  Home: undefined;
  Details: undefined;
  Modal: undefined;
};

const Stack = createStackNavigator<Routes>();

const style = {
  flex: 1,
  gap: 16,
  justifyContent: "center" as const,
  padding: 32,
};

function Home({ navigation }: StackScreenProps<Routes, "Home">) {
  const [presses, setPresses] = React.useState(0);
  return (
    <View style={style}>
      <Text>
        Test Home, then Push Details → Open Modal → Remove under modal → Close
        modal. Test Home again; it no longer responds.
      </Text>
      <Text>Home presses: {presses}</Text>
      <Button title="Test Home" onPress={() => setPresses((n) => n + 1)} />
      <Button title="Push Details" onPress={() => navigation.push("Details")} />
    </View>
  );
}

function Details({ navigation }: StackScreenProps<Routes, "Details">) {
  return (
    <View style={style}>
      <Button title="Open Modal" onPress={() => navigation.navigate("Modal")} />
    </View>
  );
}

function Modal({ navigation }: StackScreenProps<Routes, "Modal">) {
  return (
    <View style={[style, { backgroundColor: "#fff" }]}>
      <Button
        title="Remove under modal"
        onPress={() => {
          const state = navigation.getState();
          const routes = [
            state.routes[0],
            state.routes[state.routes.length - 1],
          ].map(({ key, name, params }) => ({ key, name, params }));

          navigation.reset({
            index: 1,
            routes,
          });
        }}
      />
      <Button title="Close modal" onPress={() => navigation.goBack()} />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Details" component={Details} />
        <Stack.Screen
          name="Modal"
          component={Modal}
          options={{ presentation: "transparentModal" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
