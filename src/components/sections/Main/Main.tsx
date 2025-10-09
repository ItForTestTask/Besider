import React from 'react';
import styles from './Main.module.css';
import Article from '@/components/blocks/Article/Article';
import Loading from '@/components/shared/Loading/Loading';
import { DetailedHTMLProps, HTMLAttributes, useEffect, useRef } from 'react';
import { store } from '@/redux/store';
import { useArticles } from '@/hooks/useArticles';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import { useRevalidation } from '@/hooks/useRevalidation';


store.subscribe(() => {

    // Решил использовать Redux для хранения статей, не самое лучшее решение конечно,
    // лучше бы кешировать их на сервере, но так как больше его не для чего использовать,
    // а в тз он есть, решил что пусть будет так. Ну и подгрузка статей в LocalStorage тоже тут

    const state = store.getState();
    try {
        localStorage.setItem("articles", JSON.stringify(state.articlesCache.articles));
    } catch {
        return; // обычно значит что хранилище переполнилось, статьи тяжелые, хоть я и сохраняю только самое нужное
    }
});

export interface MainProps extends DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> {}

export interface Date {
    year: number,
    month: number
}

export default function Main({ ...props }: MainProps) {

    const observerRef = useRef<HTMLDivElement | null>(null);

    const { articles, date, setDate, isLoading, fetchArticles } = useArticles({
        // Обратите внимание: данный эндпоинт NYT не дает свежие новости,
        // поэтому приходится грузить только за 4 месяца до нынешнего,
        // то, что уже попало в их архив. Иначе выдает ошибку.
        year: new Date().getFullYear(),
        month: new Date().getMonth() - 4,
    });

    useInfiniteScroll({ observerRef, isLoading, setDate });
    useRevalidation();

    // Загрузка новых статей при изменении даты через IntersectionObserver
    useEffect(() => {
        fetchArticles(date);
    }, [date, fetchArticles]);
    
    return (
        <main className={styles.main} {...props}>
            { <div className={styles.mainContainer}>
                {articles && articles.map((article, i) => {

                    const currentDate = new Date(article.pub_date);
                    const prevDate = i > 0 ? new Date(articles[i - 1].pub_date) : null;
                    const isDateChange = i === 0 ||
                        (prevDate &&
                            (currentDate.getDate() !== prevDate.getDate() ||
                            currentDate.getMonth() !== prevDate.getMonth() ||
                            currentDate.getFullYear() !== prevDate.getFullYear()));
                    
                    return (
                        <React.Fragment key={article._id} >
                            {isDateChange && <h2 className={styles.date}> News for {currentDate.toLocaleDateString('ru-RU')}</h2>}
                            <Article abstract={article.abstract}
                                multimedia={article.multimedia}
                                headline={article.headline}
                                web_url={article.web_url}
                                pub_date={article.pub_date}
                                source={article.source}
                                _id={article._id}
                                />
                        </React.Fragment>
                    );
                })}
                {isLoading && <Loading/>}
            </div>}
            <div ref={observerRef} style={{ height: 0, visibility: 'hidden' }} />
        </main>
    );
}