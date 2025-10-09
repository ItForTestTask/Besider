import { ArticleInterface } from "@/interfaces/data.interface";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface articlesState {
  articles: ArticleInterface[]
}

const initialState: articlesState = {
    articles: JSON.parse(localStorage.getItem("articles") || "[]")
};

// Тут слайс для статей, единственной вещи которую хоть как-то можно притянуть в глобальный стейт Т.Т

export const articlesSlice = createSlice({
    name: 'articlesCache',
    initialState,
    reducers: {
        addToEndArticles: (state, action: PayloadAction<ArticleInterface[]>) => {
            state.articles = [...state.articles, ...[...action.payload].reverse()];
        },

        updateArticles: (state, action: PayloadAction<ArticleInterface[]>) => {
            const existingIds = new Set(state.articles.map(a => a._id));
            const newArticles = action.payload.filter(a => !existingIds.has(a._id));

            if (newArticles.length > 0) {
                console.log('New articles have been published.  Loading it to the beginning.');
                state.articles = [...[...newArticles].reverse(), ...state.articles];
            } else console.log('No new articles have been published, there is nothing to upload.');
        }
    },
});

export const { addToEndArticles, updateArticles } = articlesSlice.actions;

export default articlesSlice.reducer;