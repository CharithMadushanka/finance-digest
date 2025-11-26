import { News } from "@/hooks/useMarketNews";
import { Linking, StyleSheet, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";
import Typography from "../ui/Typography/Typography";

interface NewsCardProps {
  item: News;
}

export default function NewsCard({ item }: NewsCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.image }}
          style={styles.image}
          contentFit="cover"
        />
      </View>
      <View style={styles.content}>
        <Typography style={styles.date}>
          {new Date(item.datetime * 1000).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </Typography>
        <Typography style={styles.source}>{item.source}</Typography>
        <Typography style={styles.headline} numberOfLines={3}>
          {item.headline}
        </Typography>
        <TouchableOpacity onPress={() => Linking.openURL(item.url)}>
          <Typography style={styles.readMore}>Read more</Typography>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 200,
    padding: 20,
    flexDirection: "row",
    columnGap: 24,
    overflow: "hidden",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#DDDCDB",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },
  imageContainer: {
    width: 140.5,
    height: 160,
    borderRadius: 10,
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
  },
  content: {
    flex: 1,
    overflow: "hidden",
  },
  date: {
    fontSize: 10,
    color: "#525252",
    marginBottom: 4,
  },
  source: {
    fontSize: 10,
    color: "#404040",
    marginBottom: 12,
  },
  headline: {
    fontSize: 16,
    color: "#262627",
    fontWeight: "bold",
    marginBottom: 12,
  },
  readMore: {
    fontSize: 10,
    color: "#737373",
    textDecorationLine: "underline",
  },
});
