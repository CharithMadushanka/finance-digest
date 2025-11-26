import { StyleSheet, View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

interface PageHeaderProps {
  enableBackButton?: boolean;
}

export default function PageHeader({
  enableBackButton = true,
}: PageHeaderProps) {
  const navigation = useNavigation();

  return (
    <View
      style={[styles.container, { height: !enableBackButton ? 24 : undefined }]}
    >
      {enableBackButton ? (
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 16,
    paddingHorizontal: 24,
  },
});
