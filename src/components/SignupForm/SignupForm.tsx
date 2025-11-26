import { StyleSheet, View, TextInput, TouchableOpacity } from "react-native";
import Typography from "../ui/Typography/Typography";
import { useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useTypedNavigation } from "@/hooks/useTypedNavigation";

export default function SignupForm() {
  const navigation = useTypedNavigation();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const validate = () => {
    let newErrors: {
      fullName: string;
      email: string;
      password: string;
      confirmPassword: string;
    } = {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    };

    if (fullName === "") {
      newErrors.fullName = "Full name is required";
    }

    if (email === "") {
      newErrors.email = "Email is required";
    }

    if (password === "") {
      newErrors.password = "Password is required";
    }

    if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (confirmPassword === "") {
      newErrors.confirmPassword = "Confirm password is required";
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setError(newErrors);
    return Object.values(newErrors).every((value) => value === "");
  };

  const handleSignup = () => {
    if (validate()) {
      navigation.navigate("SetPin");
    }
  };

  const isButtonDisabled = !fullName || !email || !password || !confirmPassword;

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <Typography style={styles.label}>Full Name*</Typography>
        <TextInput
          placeholder="Enter your full name"
          style={[
            styles.input,
            {
              borderWidth: error.fullName ? 2 : 1,
              borderColor: error.fullName ? "#B91C1C" : "#D3D3D3",
            },
          ]}
          value={fullName}
          onChangeText={setFullName}
          onBlur={() => {
            if (error.fullName && fullName !== "") {
              setError({ ...error, fullName: "" });
            }
          }}
        />
        {error.fullName ? (
          <Typography style={styles.error}>{error.fullName}</Typography>
        ) : null}
      </View>

      <View style={styles.inputContainer}>
        <Typography style={styles.label}>Email*</Typography>
        <TextInput
          placeholder="Enter your email"
          style={[
            styles.input,
            {
              borderWidth: error.email ? 2 : 1,
              borderColor: error.email ? "#B91C1C" : "#D3D3D3",
            },
          ]}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          onBlur={() => {
            if (error.email && email !== "") {
              setError({ ...error, email: "" });
            }
          }}
        />
        {error.email ? (
          <Typography style={styles.error}>{error.email}</Typography>
        ) : null}
      </View>

      <View style={styles.inputContainer}>
        <Typography style={styles.label}>Password*</Typography>
        <View
          style={[
            styles.passwordContainer,
            {
              borderWidth: error.password ? 2 : 1,
              borderColor: error.password ? "#B91C1C" : "#D3D3D3",
            },
          ]}
        >
          <TextInput
            placeholder="Enter your Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            style={styles.passwordInput}
            onBlur={() => {
              if (error.password && password !== "" && password.length >= 8) {
                setError({ ...error, password: "" });
              }
            }}
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeIcon}
          >
            <Ionicons
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={16}
              color="#747474"
            />
          </TouchableOpacity>
        </View>
        {error.password ? (
          <Typography style={styles.error}>{error.password}</Typography>
        ) : (
          <Typography style={styles.passwordHint}>
            Must be at least 8 characters.
          </Typography>
        )}
      </View>

      <View style={styles.inputContainer}>
        <Typography style={styles.label}>Confirm Password*</Typography>
        <View
          style={[
            styles.passwordContainer,
            {
              borderWidth: error.confirmPassword ? 2 : 1,
              borderColor: error.confirmPassword ? "#B91C1C" : "#D3D3D3",
            },
          ]}
        >
          <TextInput
            placeholder="Confirm your Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showConfirmPassword}
            style={styles.passwordInput}
            onBlur={() => {
              if (error.confirmPassword && confirmPassword !== "") {
                setError({ ...error, confirmPassword: "" });
              }
            }}
          />
          <TouchableOpacity
            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
            style={styles.eyeIcon}
          >
            <Ionicons
              name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
              size={16}
              color="#747474"
            />
          </TouchableOpacity>
        </View>
        {error.confirmPassword ? (
          <Typography style={styles.error}>{error.confirmPassword}</Typography>
        ) : null}
      </View>

      <TouchableOpacity
        style={[
          styles.button,
          { backgroundColor: isButtonDisabled ? "#D9D9DB" : "#805AD5" },
        ]}
        onPress={handleSignup}
        disabled={isButtonDisabled}
      >
        <Typography
          style={[
            styles.buttonText,
            { color: isButtonDisabled ? "#404040" : "#FEFEFF" },
          ]}
        >
          Sign Up
        </Typography>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: "#262627",
    marginBottom: 8,
  },
  input: {
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: "#262627",
  },
  passwordHint: {
    fontSize: 12,
    color: "#8C8C8C",
    marginTop: 8,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 8,
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
    color: "#262627",
  },
  button: {
    height: 44,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    marginTop: "auto",
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "medium",
  },
  error: {
    fontSize: 14,
    color: "#B91C1C",
    marginTop: 8,
  },
  eyeIcon: {
    width: 24,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
});
