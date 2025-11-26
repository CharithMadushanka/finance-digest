import { Alert, StyleSheet } from "react-native";

import SafeAreaContainer from "@/components/ui/SafeAreaContainer/SafeAreaContainer";
import PageContainer from "@/components/ui/PageContainer/PageContainer";
import Typography from "@/components/ui/Typography/Typography";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import SetPinForm from "@/components/SetPinForm/SetPinForm";
import { useTypedNavigation } from "@/hooks/useTypedNavigation";
import { useTypedRoute } from "@/hooks/useTypedRoute";
import useAuth from "@/hooks/useAuth";

export default function ConfirmPin() {
  const navigation = useTypedNavigation();
  const { params } = useTypedRoute<"ConfirmPin">();
  const { pin } = params;
  const { storePasscode } = useAuth();

  const handleComplete = async (confirmedPin: string) => {
    if (confirmedPin === pin) {
      await storePasscode(pin);
      navigation.navigate("NewsFeed");
    } else {
      Alert.alert("PINs do not match");
    }
  };

  return (
    <SafeAreaContainer>
      <PageHeader />
      <PageContainer>
        <Typography style={styles.title}>Confirm your PIN</Typography>
        <Typography style={styles.description}>
          Enter you PIN one more time.
        </Typography>
        <SetPinForm onComplete={handleComplete} />
      </PageContainer>
    </SafeAreaContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    color: "#262627",
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: "#737373",
  },
});
