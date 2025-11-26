import { StyleSheet } from "react-native";
import SafeAreaContainer from "@/components/ui/SafeAreaContainer/SafeAreaContainer";
import PageContainer from "@/components/ui/PageContainer/PageContainer";
import Typography from "@/components/ui/Typography/Typography";
import SignupForm from "@/components/SignupForm/SignupForm";

export default function Signup() {
  return (
    <SafeAreaContainer>
      <PageContainer paddingTop={24}>
        <Typography style={styles.title}>Introduce yourself</Typography>
        <Typography style={styles.description}>
          We need to know a bit about you to get you up and running.
        </Typography>
        <SignupForm />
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
    marginBottom: 24,
  },
});
