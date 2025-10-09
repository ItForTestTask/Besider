import { useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { addToEndArticles } from "@/redux/slices/articlesSlice";
import getArticles from "@/api/getArticles";
import { ArticleInterface } from "@/interfaces/data.interface";
import { useLoadedArticles } from "./useLoadedArticles";

export interface DateInterface {
  year: number;
  month: number;
}


// Тут я описываю функцию обработки fetch, если есть возможность,
// то не обращаемся к бэку, а подгружаем из LocalStorage.

export function useArticles(initialDate: DateInterface) {
    const articles: ArticleInterface[] = useSelector(
        (state: RootState) => state.articlesCache.articles
    );
    const dispatch: AppDispatch = useDispatch();

    // Стейт загрузки статей.
    const [date, setDate] = useState<DateInterface>(initialDate);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    const fetchArticles = useCallback(
        async (newFetchDate: DateInterface = date) => {
        setIsLoading(true);

        const hasArticlesForMonth = articles.some((article) => {
            const pub = new Date(article.pub_date);
            return (
            pub.getFullYear() === newFetchDate.year &&
            pub.getMonth() + 1 === newFetchDate.month
            );
        });

        if (hasArticlesForMonth) {
            console.log(
            `Using cached articles since ${newFetchDate.month}/${newFetchDate.year}`
            );
            setIsLoading(false);
            return;
        }

        try {
            console.log("Fetching...");
            const data: ArticleInterface[] = await getArticles(newFetchDate);
            dispatch(addToEndArticles(data));
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
        },
        [date]
    );

    const loadedArticles = useLoadedArticles(articles, date);

    return { articles: loadedArticles, date, setDate, isLoading, fetchArticles };
}
