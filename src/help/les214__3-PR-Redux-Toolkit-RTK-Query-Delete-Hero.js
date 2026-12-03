// Удаление героя.

// 1
// apiSlice.js
// Создаем новую мутацию
deleteHero : builder.mutation({
    query : id =>({
        
    })
})

// Тут вместо героя, мы будем получать уникальный id
// query : id => 


deleteHero: builder.mutation({
    query: id => ({
        url: `/heroes/${id}`,
        method: 'DELETE',
    }),
    invalidatesTags: ['Heroes']
})

// 2
// Вытащим хук по удалению героя
export const { useGetHeroesQuery, useCreateHeroMutation, useDeleteHeroMutation } = apiSlice;



// Весь код
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001/' }),
    tagTypes: ['Heroes'],
    endpoints: builder => ({
        getHeroes: builder.query({
            query: () => '/heroes',
            providesTags: ['Heroes']
        }),
        createHero: builder.mutation({
            query: hero => ({
                url: '/heroes',
                method: 'POST',
                body: hero
            }),
            invalidatesTags: ['Heroes']
        }),
        deleteHero: builder.mutation({
            query: id => ({
                url: `/heroes/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Heroes']
        })

    })
})


export const { useGetHeroesQuery, useCreateHeroMutation, useDeleteHeroMutation } = apiSlice;



// 3
// HeroesList.js
// импортируем  useDeleteHeroMutation
import { useGetHeroesQuery, useDeleteHeroMutation } from '../../api/apiSlice';


// 4
// вытаскиваем ф-цию, которая будет вызывать нашу мутацию.
// Напоминаю, что здесь useDeleteHeroMutation() сгенерирует массив.
const [deleteHero] = useDeleteHeroMutation();


// 5
// Ф-цию вызывающую мутацию используем вместо onDelete
// было
const onDelete = useCallback((id) => {
    request(`http://localhost:3001/heroes/${id}`, "DELETE")
        .then(data => {
            console.log(data, 'Deleted');
            dispatch(heroDeleted(id))
        })
        .catch(err => console.log(err));
    // eslint-disable-next-line  
}, [request]);

// Стало
const onDelete = useCallback((id) => {
    deleteHero(id)
}, [request]);



//////////////////////////////////////////////////////////////
// Проверим в браузере. Удалим героя.



// 6
// Почистим наш проект от ненужных файлов и кода

// удалим
// HeroesList.js
useEffect(() => {
    dispatch(fetchHeroes());
}, []);

const dispatch = useDispatch();

const { request } = useHttp();

---------------------------------------------------------------------
// иземеним  onDelete т.к. удалили request
// было 
const onDelete = useCallback((id) => {
    deleteHero(id)
}, [request]);

// стало
const onDelete = useCallback((id) => {
    deleteHero(id)
}, []);
---------------------------------------------------------------------
// удалим зависимости 

//////////////////////////////////////////////////////////////
// Проверим в браузере.

// 7
// Удалим весь
// heroesSlice.js
// и в store -> index.js 
// удаляем зависимость heroes.js 
import heroes from '../components/heroesList/heroesSlice';

// было
const store = configureStore({
    reducer: {
        heroes,
        filters,
        [apiSlice.reducerPath]: apiSlice.reducer
    },
    middleware: getDefaultMiddleware => getDefaultMiddleware().concat(stringMiddleware, apiSlice.middleware),

    devTools: process.env.NODE_ENV !== 'production',
})

// Стало
const store = configureStore({
    reducer: {
        filters,
        [apiSlice.reducerPath]: apiSlice.reducer
    },
    middleware: getDefaultMiddleware => getDefaultMiddleware().concat(stringMiddleware, apiSlice.middleware),

    devTools: process.env.NODE_ENV !== 'production',
})


// 8
// HeroesAddForm.js
// Тоже нужно удалить createHero если есть

//////////////////////////////////////////////////////////////
// Проверим в браузере.