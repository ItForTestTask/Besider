import { ArticleInterface } from "@/interfaces/data.interface";
import { useEffect, useState } from "react";
import { DateInterface } from "./useArticles";

// Отображаем статьи по месяцам, а не все, что есть в articles
// (нужно, если в кэше несколько месяцев, без такой проверки зарендерится сразу все),
// а так, при достижении конца месяца будет подгружаться новый


export function useLoadedArticles(articles: ArticleInterface[], date: DateInterface) {
    const [loaded, setLoaded] = useState<ArticleInterface[]>([]);
    
    useEffect(() => {
        const currentMonthArticles = articles.filter((article) => {
        const pub = new Date(article.pub_date);
        return (
            pub.getFullYear() === date.year &&
            pub.getMonth() + 1 === date.month
        );
        });

        if (currentMonthArticles.length > 0) {
            setLoaded((prev) => [...prev, ...currentMonthArticles]);
        }
    }, [articles, date]);

    return loaded;
}