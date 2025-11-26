import { StyleSheet } from "react-native";

import SafeAreaContainer from "@/components/ui/SafeAreaContainer/SafeAreaContainer";
import PageContainer from "@/components/ui/PageContainer/PageContainer";
import Typography from "@/components/ui/Typography/Typography";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import SetPinForm from "@/components/SetPinForm/SetPinForm";
import { useTypedNavigation } from "@/hooks/useTypedNavigation";

export default function SetPin() {
  const navigation = useTypedNavigation();

  const handleComplete = (pin: string) => {
    navigation.navigate("ConfirmPin", { pin });
  };

  return (
    <SafeAreaContainer>
      <PageHeader />
      <PageContainer>
        <Typography style={styles.title}>Set a PIN</Typography>
        <Typography style={styles.description}>
          You can use this to log back in securely.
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
