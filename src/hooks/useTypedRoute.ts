import { useRoute } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/index";

export function useTypedRoute<T extends keyof RootStackParamList>() {
  return useRoute<NativeStackScreenProps<RootStackParamList, T>["route"]>();
}
