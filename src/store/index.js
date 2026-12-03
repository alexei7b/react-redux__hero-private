import { configureStore } from '@reduxjs/toolkit';
import { apiSlice } from '../components/api/apiSlice';
import heroes from '../components/heroesList/heroesSlice'
import filters from '../components/heroesFilters/filterSlice'


const stringMiddleware = () => (next) => (action) => {
    if (typeof action === 'string') {
        return next({
            type: action
        })
    }
    return next(action)
}


const store = configureStore({
    reducer: { 
        heroes, 
        filters,
        [apiSlice.reducerPath] : apiSlice.reducer
     },
    middleware: getDefaultMiddleware => getDefaultMiddleware().concat(stringMiddleware, apiSlice.middleware),
    devTools: process.env.NODE_ENV !== 'production'
})


export default store;
