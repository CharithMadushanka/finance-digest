import { ActivityIndicator, StyleSheet, ScrollView, View } from "react-native";
import SafeAreaContainer from "@/components/ui/SafeAreaContainer/SafeAreaContainer";
import Typography from "@/components/ui/Typography/Typography";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import useMarketNews from "@/hooks/useMarketNews";
import NewsCard from "@/components/NewsCard/NewsCard";

export default function NewsFeed() {
  const { news, loading } = useMarketNews();

  if (loading) {
    return (
      <SafeAreaContainer>
        <View style={styles.loadingContainer}>
          <ActivityIndicator />
        </View>
      </SafeAreaContainer>
    );
  }
  return (
    <SafeAreaContainer>
      <ScrollView contentContainerStyle={styles.container}>
        <PageHeader enableBackButton={false} />
        <Typography style={styles.title}>News Feed</Typography>
        <View style={styles.list}>
          {news.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    color: "#262627",
    marginBottom: 24,
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  list: {
    rowGap: 12,
  },
});
