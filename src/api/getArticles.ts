import { Date } from "@/components/sections/Main/Main";
import { ArticleInterface, RootInterface } from "@/interfaces/data.interface";


export default async function getArticles({ year, month } : Date): Promise<ArticleInterface[]> {

    const res = await fetch(`/api/articles?year=${year}&month=${month}`);

    if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();

    if ('fault' in data) {
        console.error("NYT API error:", data.fault.faultstring);
        return [];
    }

    const articles: RootInterface[] = data.response?.docs ?? [];

    const filteredArticles: ArticleInterface[] = articles.map(a => ({
        abstract: a.abstract,
        multimedia: a.multimedia && a.multimedia.length > 0 ? [{ url: a.multimedia[0].url }] : [],
        headline: a.headline && { main: a.headline.main },
        web_url: a.web_url,
        pub_date: a.pub_date,
        source: a.source,
        _id: a._id
    }));

    return filteredArticles;
}