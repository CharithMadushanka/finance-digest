import "react-native-reanimated";
import * as SplashScreen from "expo-splash-screen";

import { Navigation, RootStackParamList } from "./navigation";
import { useCallback, useEffect, useState } from "react";
import useAuth from "@/hooks/useAuth";

SplashScreen.preventAutoHideAsync();

export function App() {
  const { isPasscodeSet } = useAuth();

  const [initialRouteName, setInitialRouteName] = useState<
    keyof RootStackParamList | undefined
  >(undefined);

  useEffect(() => {
    isPasscodeSet().then((isPasscodeSet) => {
      if (isPasscodeSet) {
        setInitialRouteName("Login");
      } else {
        setInitialRouteName("SignUp");
      }
    });
  }, [isPasscodeSet]);

  const onNavigationReady = useCallback(async () => {
    if (initialRouteName) {
      await SplashScreen.hideAsync();
    }
  }, [initialRouteName]);

  if (!initialRouteName) {
    return null;
  }

  return (
    <Navigation
      onReady={onNavigationReady}
      initialRouteName={initialRouteName}
    />
  );
}
