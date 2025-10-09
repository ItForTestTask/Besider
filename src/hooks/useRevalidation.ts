import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { updateArticles } from "@/redux/slices/articlesSlice";
import getArticles from "@/api/getArticles";
import { ArticleInterface } from "@/interfaces/data.interface";

// Ревалидация каждые 30 секунд

export function useRevalidation() {
  const dispatch: AppDispatch = useDispatch();

  useEffect(() => {
    const currentMonthDate = {
      year: new Date().getFullYear(),
      month: new Date().getMonth() - 4,
    };

    const interval = setInterval(async () => {
      console.log(
        "30 seconds have passed. Сhecking for new articles for this month."
      );
      try {
        const data: ArticleInterface[] = await getArticles(currentMonthDate);
        dispatch(updateArticles(data));
      } catch (err) {
        console.error(err);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);
}
