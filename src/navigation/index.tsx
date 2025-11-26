import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import NewsFeed from "./screens/NewsFeed";
import Signup from "./screens/Signup";
import SetPin from "./screens/SetPin";
import ConfirmPin from "./screens/ConfirmPin";
import Login from "./screens/Login";

export type RootStackParamList = {
  SignUp: undefined;
  SetPin: undefined;
  ConfirmPin: { pin: string };
  FaceIdPermission: undefined;
  Login: undefined;
  NewsFeed: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootStack({
  initialRouteName,
}: {
  initialRouteName: keyof RootStackParamList;
}) {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName={initialRouteName}
    >
      {/* Sign-up flow */}
      <Stack.Screen name="SignUp" component={Signup} />
      <Stack.Screen name="SetPin" component={SetPin} />
      <Stack.Screen name="ConfirmPin" component={ConfirmPin} />

      {/* Login flow */}
      <Stack.Screen name="Login" component={Login} />

      {/* App flow */}
      <Stack.Screen name="NewsFeed" component={NewsFeed} />
    </Stack.Navigator>
  );
}

interface NavigationProps {
  onReady?: () => void;
  initialRouteName: keyof RootStackParamList;
}

export function Navigation({ onReady, initialRouteName }: NavigationProps) {
  return (
    <NavigationContainer onReady={onReady}>
      <RootStack initialRouteName={initialRouteName} />
    </NavigationContainer>
  );
}
