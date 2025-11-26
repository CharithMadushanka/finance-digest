import {
  StatusBar,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";

import Typography from "@/components/ui/Typography/Typography";
import { useTypedNavigation } from "@/hooks/useTypedNavigation";
import { LinearGradient } from "expo-linear-gradient";
import { useRef, useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import useAuth from "@/hooks/useAuth";

export default function SetPin() {
  const insets = useSafeAreaInsets();
  const navigation = useTypedNavigation();
  const { isPasscodeCorrect } = useAuth();

  const [pin, setPin] = useState("");
  const inputRef = useRef<TextInput>(null);

  const isButtonDisabled = pin.length !== 4;

  const handleContinue = () => {
    isPasscodeCorrect(pin).then((isPasscodeCorrect) => {
      if (isPasscodeCorrect) {
        navigation.navigate("NewsFeed");
      } else {
        Alert.alert("Invalid passcode");
      }
    });
  };

  return (
    <>
      <StatusBar backgroundColor={"#553C9A"} />
      <LinearGradient
        colors={["#553C9A", "#1A0F63"]}
        style={[styles.gradient, { paddingBottom: insets.bottom + 24 }]}
      >
        <View style={styles.content}>
          <Typography style={styles.title}>
            Welcome to{"\n"}Finance Digest
          </Typography>
          <Typography style={styles.description}>
            Enter your passcode
          </Typography>
          <View style={styles.pinContainer}>
            {[1, 2, 3, 4].map((item) => (
              <TouchableOpacity
                key={item}
                style={styles.pinWrapper}
                onPress={() => inputRef.current?.focus()}
              >
                <Typography style={styles.pin}>
                  {pin.length >= item ? pin[item - 1] : "-"}
                </Typography>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              ref={inputRef}
              value={pin}
              style={styles.input}
              keyboardType="numeric"
              maxLength={4}
              onChangeText={(text) => setPin(text)}
            />
          </View>
        </View>
        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: isButtonDisabled ? "#D9D9DB" : "transparent",
              borderWidth: isButtonDisabled ? 0 : 2,
            },
          ]}
          onPress={handleContinue}
          disabled={isButtonDisabled}
        >
          <Typography
            style={[
              styles.buttonText,
              {
                color: isButtonDisabled ? "#404040" : "white",
              },
            ]}
          >
            Continue
          </Typography>
        </TouchableOpacity>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    paddingTop: 24,
    paddingLeft: 24,
    paddingRight: 24,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 30,
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 32,
  },
  description: {
    fontSize: 18,
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 24,
  },
  pinContainer: {
    flexDirection: "row",
    columnGap: 8,
  },
  pinWrapper: {
    width: 60.25,
    height: 40,
    borderWidth: 1,
    borderColor: "#D3D3D3",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  pin: {
    fontSize: 16,
    color: "#FFFFFF",
  },
  inputContainer: {
    width: 0,
    height: 0,
    overflow: "hidden",
  },
  input: {
    opacity: 0,
  },
  button: {
    width: "100%",
    height: 44,
    borderColor: "white",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginTop: "auto",
  },
  buttonText: {
    fontSize: 16,
  },
});
