import { StyleSheet, View, TextInput, TouchableOpacity } from "react-native";
import { useRef, useState } from "react";

interface SetPinFormProps {
  onComplete: (pin: string) => void;
}

export default function SetPinForm({ onComplete }: SetPinFormProps) {
  const [pin, setPin] = useState("");
  const inputRef = useRef<TextInput>(null);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const handleEndEditing = () => {
    if (pin.length === 4) {
      onComplete(pin);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.dotContainer}
        onPress={focusInput}
      >
        {[1, 2, 3, 4].map((item, index) => {
          const filled = index < pin.length;
          return (
            <View key={item} style={styles.dotWrapper}>
              <View
                style={[
                  styles.dot,
                  { backgroundColor: filled ? "#181818" : "#D6D6D8" },
                ]}
              />
            </View>
          );
        })}
      </TouchableOpacity>
      <View style={styles.inputContainer}>
        <TextInput
          ref={inputRef}
          value={pin}
          style={styles.input}
          keyboardType="numeric"
          maxLength={4}
          onChangeText={(text) => setPin(text)}
          onEndEditing={handleEndEditing}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 72,
  },
  dotContainer: {
    flexDirection: "row",
    justifyContent: "center",
    columnGap: 8,
  },
  dotWrapper: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 100,
  },
  inputContainer: {
    width: 0,
    height: 0,
    overflow: "hidden",
  },
  input: {
    opacity: 0,
  },
});
