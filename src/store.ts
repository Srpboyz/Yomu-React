import { configureStore, createSlice } from '@reduxjs/toolkit';
import { ReaderDirection, ReduxState } from './types';


const initialState: ReduxState = {
    readerDirection: ReaderDirection.Vertical,
    sources: []
}

const settingsSlice = createSlice({
    name: "settings",
    initialState,
    reducers: {
        setReaderDirection: (state, action) => {
            state.readerDirection = action.payload
        },
        setSources: (state, action) => {
            state.sources = action.payload
        },
        updateFilters: (state, action) => {
            const data = action.payload;
            state.sources = state.sources.map(source => {
                if (source.id !== data.id) return source
                return {
                    ...source,
                    filters: source.filters.map((filter) => {
                        return { ...filter, value: data[filter.key] }
                    })
                }
            })
        }
    }
})

export const store = configureStore({
    reducer: settingsSlice.reducer
})

export const { setReaderDirection, setSources, updateFilters } = settingsSlice.actions