import { useEffect, RefObject } from "react";
import { DateInterface } from "./useArticles";

interface Props {
  observerRef: RefObject<HTMLDivElement | null>;
  isLoading: boolean;
  setDate: React.Dispatch<React.SetStateAction<DateInterface>>;
}

// Получаем информацию когда подгружать новые статьи

export function useInfiniteScroll({ observerRef, isLoading, setDate }: Props) {
  useEffect(() => {
    if (!observerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries[0];
        if (target.isIntersecting && !isLoading) {
          console.log(
            "Reached end of feed. Loading articles for previous month."
          );
          setDate((prev) => {
            let newMonth = prev.month - 1;
            let newYear = prev.year;
            if (newMonth === 0) {
              newMonth = 12;
              newYear -= 1;
            }
            return { year: newYear, month: newMonth };
          });
        }
      },
      {
        root: null,
        rootMargin: "300px",
        threshold: 0.1,
      }
    );

    observer.observe(observerRef.current);

    return () => observer.disconnect();
  }, [isLoading]);
}
