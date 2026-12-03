//// ДЗ. Сделать тоже самое для filters 

// 1
// Для фильтров необходимо добавить ID, в таком формате
"filters": [
    {
      "id" : "all",
      "name": "all",
      "label": "Все",
      "className": "btn-outline-dark"
    },
    {
      "id" : "fire",
      "name": "fire",
      "label": "Огонь",
      "className": "btn-danger"
    },
.......

// сохраняем, перезапускаем

// 2
// filterSlice.js
// import createEntityAdapter
import { createSlice, createAsyncThunk, createEntityAdapter } from "@reduxjs/toolkit";
// далее создание адаптера
const filterAdapter = createEntityAdapter();


// 3 
const initialState = filterAdapter.getInitialState({
    filtersLoadingStatus: 'idle',
    activeFilter: 'all'
});
console.log(initialState);

// 4
//Вызовем filterAdapter
const filterSlice = createSlice({
    name: 'filter',
    initialState,
    reducers: {
        activeFilterChanged: (state, action) => {
            state.activeFilter = action.payload   // тут
        }
    },
    extraReducers: (buider) => {
        buider
            .addCase(fetchFilters.pending, state => { state.filtersLoadingStatus = 'loading' })
            .addCase(fetchFilters.fulfilled, (state, action) => {
                state.filtersLoadingStatus = 'idle';
                filterAdapter.setAll(state, action.payload);  // тут
            })
            .addCase(fetchFilters.rejected, state => { state.filtersLoadingStatus = 'error' })
            .addDefaultCase(() => { })
    }
});

// 5
// Экспорт
export const { selectAll } = filterAdapter.getSelectors(state => state.filters);


// 6
// HeroesFilters.js
// import selectAll
import { activeFilterChanged, fetchFilters, selectAll } from './filterSlice';


// 7
// import store
import store from '../../store';


//8
// получаем filters  c
// было
const { filters, filtersLoadingStatus, activeFilter } = useSelector(state => state.filters);

// стало
const { filtersLoadingStatus, activeFilter } = useSelector(state => state.filters);
const filters = selectAll(store.getState());   // тут мы получим глобальный state
// команда const  selectAll, воспользуется этой ф-цией filterAdapter.getSelectors(state => state.filters);
// и вытащит от туда фильтры 