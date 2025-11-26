import { StyleSheet, View } from "react-native";

interface PageContainerProps {
  children: React.ReactNode;
  paddingTop?: number;
  paddingBottom?: number;
  paddingLeft?: number;
  paddingRight?: number;
}

export default function PageContainer({
  children,
  paddingTop = 16,
  paddingBottom = 24,
  paddingLeft = 24,
  paddingRight = 24,
}: PageContainerProps) {
  return (
    <View
      style={[
        styles.container,
        {
          paddingTop,
          paddingBottom,
          paddingLeft,
          paddingRight,
        },
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
