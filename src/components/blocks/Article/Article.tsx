import { ArticleInterface } from '@/interfaces/data.interface';
import styles from './Article.module.css';
import ImgTag from '@/components/shared/ImgTag/ImgTag';
import Plug from './plug.jpg';
import { truncateText } from '@/helpers';

export interface ArticleProps extends ArticleInterface { }

export default function Article({ abstract, multimedia, headline, web_url, pub_date, source, ...props }: ArticleProps) {
    
    const date = new Date(pub_date);

    const options: Intl.DateTimeFormatOptions = {
        month: "short",
        day: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    };

    const formatted = date.toLocaleString("en-US", options);

    const preview = multimedia.length > 0 && multimedia[0]?.url
    ? `https://www.nytimes.com/${multimedia[0].url}`
    : Plug;
    
    return (
        <a href={web_url} className={styles.article} target='_blank' rel='noreferrer' {...props}>
            <span className={styles.title}>{source}</span>
            <span className={styles.description}>{`${truncateText(abstract, 110)}`}</span>
            <div className={styles.imgContainer}>
                <ImgTag
                    className={styles.img}
                    src={preview}
                    alt={headline.main}
                    loading="lazy"
                />
            </div>
            <span className={styles.date}>{formatted}</span>
            
        </a>
    );
}