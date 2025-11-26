import {
  StyleSheet,
  Text,
  TextStyle,
  StyleProp,
  TextProps,
} from "react-native";

interface TypographyProps extends TextProps {
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
}

export default function Typography({
  children,
  style,
  ...props
}: TypographyProps) {
  return (
    <Text {...props} style={[style, styles.text]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontFamily: "Roboto",
  },
});
