import { useEffect, useState } from "react";
import axios from "axios";
import { API_KEY } from "../../constants";
import { Alert } from "react-native";

export interface News {
  category: string;
  datetime: number;
  headline: string;
  id: number;
  image: string;
  related: string;
  source: string;
  summary: string;
  url: string;
}

export default function useMarketNews(): {
  news: News[];
  loading: boolean | null;
} {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState<boolean | null>(null);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`https://finnhub.io/api/v1/news?category=general`, {
        headers: {
          "X-Finnhub-Token": API_KEY,
        },
      })
      .then((response) => {
        setNews(response.data);
      })
      .catch((error) => {
        Alert.alert("Error fetching market news", error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return { news, loading };
}
