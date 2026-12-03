// И самое главное: RTK Query решает похожую задачу, что и createAsyncThunk,
//  но делает это на более высоком уровне абстракции.
// 1. В чём проблема нашего текущего подхода?
// Вспомни, что мы только что сделали с createAsyncThunk.
// Чтобы получить героев, нам пришлось:
// Создать асинхронный thunk.
// Выполнить HTTP-запрос.
// Обработать pending, fulfilled, rejected.
// Записать данные в Redux.
// Создать статус загрузки.
// В компоненте самостоятельно отобразить Spinner или ошибку.
// Получается довольно много кода для обычного GET-запроса.


// А теперь представь, что у тебя приложение не с героями, а с сотнями сущностей:
// Герои. Пользователи. Комментарии. Посты. Категории. Товары.

// Для каждой сущности приходится повторять похожую логику.
// RTK Query позволяет автоматизировать значительную часть этой работы.



// 2. Что такое RTK Query?
// RTK Query — это инструмент внутри Redux Toolkit для работы с API.

// Он умеет:
// Выполнять HTTP-запросы.
// Хранить полученные данные в Redux.
// Отслеживать загрузку и ошибки.
// Кэшировать данные.
// Повторно использовать уже загруженные данные.
// Обновлять данные после изменений на сервере.
// То есть тебе не нужно самостоятельно писать большую часть инфраструктуры для работы с сервером.



=========================================================

// 1
// Создадим в проекте отдельный срез, в новой папке src/api  -> apiSlice.js
// а еще рекомендуют создавать папку в components/api и уже тут создавать apiSlice.js

================================================================================
// 1. Зачем нужна папка api?
// Мы создали папку api, чтобы хранить в одном месте логику взаимодействия приложения с сервером.
// Например, у нас есть сервер:
http://localhost:3001/

// И несколько ресурсов:
/heroes — герои.
/filters — фильтры.
/users — пользователи.

Примерная структура проекта для Notepad++:

src/
|
|-- api/
|   |-- apiSlice.js
|
|-- components/
|   |
|   |-- heroesList/
|   |   |-- HeroesList.js
|   |   |-- heroesSlice.js
|   |   |-- heroesThunk.js
|   |
|   |-- heroesFilters/
|   |   |-- HeroesFilters.js
|   |   |-- filterSlice.js
|   |
|   |-- heroesListItem/
|   |   |-- HeroesListItem.js
|   |
|   |-- heroesAddForm/
|   |   |-- HeroesAddForm.js
|   |
|   |-- spinner/
|       |-- Spinner.js
|
|-- hooks/
|   |-- http.hook.js
|
|-- actions/
|   |-- index.js
|
|-- store/
|   |-- index.js
|
|-- App.js
|-- index.js


// Назначение основных папок:
// api — RTK Query, запросы к серверу.
// components — React-компоненты и Redux-слайсы.
// hooks — пользовательские React Hooks.
// actions — асинхронные actions (если ещё используешь старый подход).
// store — настройка Redux Store.

// Примечание: после полного перехода на RTK Query файл heroesThunk.js и старые запросы из actions 
// могут больше не понадобиться.


+----------------------------------+------------------------------------------+
| Было (старый подход)             | Становится (RTK Query)                   |
+----------------------------------+------------------------------------------+
| useHttp()                        | fetchBaseQuery()                         |
| createAsyncThunk                 | builder.query()                          |
| heroesFetching                   | isLoading                                |
| heroesFetched                    | data                                     |
| heroesFetchingError              | isError                                  |
| request(..., 'DELETE')           | builder.mutation()                       |
| dispatch(heroDelete(id))         | Автоматическое обновление кэша через     |
|                                  | теги (providesTags / invalidatesTags)    |
+----------------------------------+------------------------------------------+


================================================================================



// apiSlice.js
// импортируем сущности
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


// 2
// Создадим ф-ционал для работы с сервером
// createApi — это фактически точка, где ты описываешь API твоего приложения и его запросы.
// Это имя, под которым RTK Query будет хранить своё состояние в Redux Store.
export const apiSlice = createApi({
    // Это главная функция RTK Query.
    // С её помощью мы создаём API-сервис, который будет отвечать за взаимодействие нашего приложения с сервером.
    // Можно представить, что мы создаём отдельный центр управления всеми HTTP-запросами.
})

// 3
// Добавляем reducerPath
// По факту это название нашего редюсера т.е. все наши данные будут помещены в store.api
reducerPath: 'api'

export const apiSlice = createApi({
    reducerPath: 'api'   // Это название раздела Redux Store, в котором RTK Query будет хранить своё состояние.
                            // Почему api? Потому что мы сами указали это название. Можно было написать и apiService.

})

// 4
// baseQuery - «Для выполнения HTTP-запросов используй fetchBaseQuery».
// fetchBaseQuery — готовая обёртка RTK Query над обычным fetch.
// baseUrl - Это базовый адрес твоего сервера.

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({baseUrl: 'http://localhost:3001/'})
    // fetchBaseQuery — небольшая обёртка над стандартным JavaScript fetch.
    // Она позволяет задать базовый адрес сервера один раз.
})

// 5
// Далее ты описываешь, какие запросы умеет выполнять твой API-сервис.
// 1. endpoints — это список операций, которые твоё приложение может выполнять с сервером.
// 2. builder — это специальный объект, который предоставляет RTK Query.
endpoints: builder => ({

})
.................................................................

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001/' }),
    endpoints: builder => ({
        ....
    })
})

------------------------------------------------------------------------------------------
// Упрощённо:
builder
   │
   ├── query()     → получить данные
   │
   └── mutation()  → изменить данные
------------------------------------------------------------------------------------------

// 7
//  getHeroes  — это название твоего endpoint'а. Ты сам его придумал. Оно означает: «Получить героев».
// builder.query({ }) Говорит. «Этот endpoint предназначен для получения данных».

getHeroes: builder.query({
    
})
.................................................................
export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001/' }),
    endpoints: builder => ({
        getHeroes: builder.query({
           
        })
    })
})



// 8
// query - «По какому адресу делать запрос». 
query: () => '/heroes'

// У тебя baseUrl: baseUrl: 'http://localhost:3001/'
// и endpoint:  query: () => '/heroes'
// В итоге получается:  http://localhost:3001/ + /heroes
GET http://localhost:3001/heroes 
.................................................................
export const apiSlice = createApi({
    reducerPath: 'api',

    baseQuery: fetchBaseQuery({
        baseUrl: 'http://localhost:3001/'
    }),

    endpoints: builder => ({
        getHeroes: builder.query({
            query: () => '/heroes'
        })
    })
});


// 9
// та строка — достаёт автоматически созданный RTK Query хук из apiSlice,
// чтобы ты мог использовать его в React-компонентах.
export const {useGetHeroesQuery} = apiSlice;



===============================================================================================
// Откуда взялся useGetHeroesQuery? Ты выше написал: getHeroes
// RTK Query увидел endpoint: getHeroes  и автоматически создал для него React-хук: useGetHeroesQuery

// Что возвращает useGetHeroesQuery?
// Вот здесь начинается самое интересное. Когда ты вызовешь:
const { data, isLoading, isError, error } = useGetHeroesQuery();

// RTK Query самостоятельно выполнит запрос и вернёт объект с состоянием запроса.
// Разберём основные свойства:


| Свойство    | Что означает                         |
|-------------|--------------------------------------|
| data        | Полученные данные (герои)            |
| isLoading   | Первоначальная загрузка данных       |
| isFetching  | В данный момент выполняется запрос   |
| isSuccess   | Запрос успешно завершён              |
| isError     | Произошла ошибка при запросе          |
| error       | Информация об ошибке                 |




===============================================================================================

// То есть примерно такая цепочка:
getHeroes
    ↓
builder.query(...)
    ↓
RTK Query автоматически создаёт
    ↓
useGetHeroesQuery
------------------------------------------------------------------------------------------

// То есть нам больше не нужно вручную создавать heroesLoadingStatus для этого запроса!
//  Но сначала нужно подключить apiSlice к Store


// 10
// Настроем наш store. Перейдем в store -> index.js
// импортируем apiSlice
import { apiSlice } from '../api/apiSlice';

// 11
// Нам нужно создать два reducers (сгенерировать их програмно)
// было
const store = configureStore({
    reducer: { heroes, filters },
....


// стало
const store = configureStore({
    reducer: {
        heroes,
        filters,
        [apiSlice.reducerPath]: apiSlice.reducer
        // apiSlice.reducer — отвечает за хранение кэша, данных и состояний запросов в Redux.

    },

// Ты раньше написал: reducerPath: 'api', 
// Поэтому: apiSlice.reducerPath равно: 'api'
// Получается такая запись [apiSlice.reducerPath]: apiSlice.reducer
// фактически превращается в: api: apiSlice.reducer
// Квадратные скобки здесь нужны потому, что это computed property — имя свойства берётся из переменной.

------------------------------------------------------------------------------------------
// Получается:
Redux Store
│
├── heroes
│   └── твой heroesSlice
│
├── filters
│   └── твой filtersSlice
│
└── api
    └── RTK Query
        ├── queries
        ├── mutations
        └── cache
------------------------------------------------------------------------------------------



// 12
// Подключим еще одни Middlewere - apiSlice.middleware
// Она нужна для того, чтобы RTK Query мог обрабатывать запросы, кэширование, подписки и т.д.
// apiSlice.middleware — отвечает за работу запросов, управление подписками, кэшированием и другими
//  механизмами RTK Query.

// было
middleware: getDefaultMiddleware => getDefaultMiddleware().concat(stringMiddleware),

// стало
middleware: getDefaultMiddleware => getDefaultMiddleware().concat(stringMiddleware, apiSlice.middleware),

// То есть в configureStore обычно подключаются две вещи:
// reducer: {
//     [apiSlice.reducerPath]: apiSlice.reducer
// },

// middleware: getDefaultMiddleware =>
//     getDefaultMiddleware().concat(apiSlice.middleware)

// Reducer → хранит состояние RTK Query.
// Middleware → обеспечивает работу RTK Query.


// 13
// Нам нужно получить данные в компоненте 
// HeroesList.js
// Нужно получить хук
import { useGetHeroesQuery } from '../../api/apiSlice';

// Это автоматически созданный RTK Query хук для твоего endpoint getHeroes. 
// RTK Query увидел: getHeroes и автоматически создал: useGetHeroesQuery






// 14
// Нужно запустить  хук useGetHeroesQuery, внутри которого будут различные сущности, которые можно использовать
const {} = useGetHeroesQuery();

----------------------------------------------------------------------

// useGetHeroesQuery() — автоматически созданный RTK Query хук.
// Когда ты его вызываешь, он возвращает объект с информацией о запросе.
// Условно этот объект может выглядеть так:


{
    data: [
        { id: 1, name: 'Batman', element: 'earth' },
        { id: 2, name: 'Superman', element: 'fire' }
    ],
    isFetching: false,
    isLoading: false,
    isSuccess: true,
    isError: false
}
----------------------------------------------------------------------



const HeroesList = () => {

    const {
        data : heroes,     // данные 
        isFetching,
        isLoading,
        isSuccess,
        isError
    } = useGetHeroesQuery();

============================================================================================
// теперь у нас 5 переменных
+------------+------------------------------------------+
| Переменная | Что содержит                             |
+------------+------------------------------------------+
| heroes     | Массив полученных героев                 |
| isFetching | Выполняется ли сейчас запрос             |
| isLoading  | Идёт ли первоначальная загрузка          |
| isSuccess  | Успешно ли получены данные                |
| isError    | Произошла ли ошибка                      |
+------------+------------------------------------------+

// Раньше ты писал:
const { heroesLoadingStatus } = useSelector(state => state.heroes);

// И самостоятельно проверял:

if (heroesLoadingStatus === 'loading') {
    return <Spinner />;
}

// Теперь RTK Query делает это за тебя:
const {
    data: heroes = [],
    isLoading,
    isError
} = useGetHeroesQuery();

if (isLoading) {
    return <Spinner />;
}

if (isError) {
    return <h5>Ошибка загрузки</h5>;
}

============================================================================================

data : heroes,   // данные уже получены, что бы убедиться, выведем их в консоль
// было 
const elements = renderHeroesList(filteredHeroes);

// Проверим данные
const elements = renderHeroesList(heroes);


///////////////////////////////
// Проверим в браузере  

// (была ошибка из импорта @reduxjs/toolkit/query, вместо @reduxjs/toolkit/query/react)
// Ошибка возникла потому, что HTTP-запрос асинхронный: компонент успевает отрендериться раньше,
// чем приходит data, поэтому heroes на первом рендере равен undefined. 
// А renderHeroesList пытается обратиться к heroes.length.

// 15
// Исправляем
// Было
const {
        data: heroes,
        isFetching,
        isLoading,
        isSuccess,
        isError
    } = useGetHeroesQuery();


// Стало
const {
    data: heroes = [],
    isLoading,
    isError
} = useGetHeroesQuery();

// Но по сути

// Было
if (heroesLoadingStatus === "loading") {
        return <Spinner />;
    } else if (heroesLoadingStatus === "error") {
        return <h5 className="text-center mt-5">Ошибка загрузки</h5>
    }

/// Стало
if (isLoading) {
    return <Spinner />;
} else if (isError) {
    return <h5 className="text-center mt-5">Ошибка загрузки</h5>
}



//////////////////////////////////////////////////////////////
// Проверим в браузере. Зайдем в Redux Toolkit 
// Данные (героев) подгружаются, но не фильтры 
// НО ВО ВСЕХ СЛУЧАЯХ ДОБАВЛЕНИЕ И УДАЛЕНИЕ ПЕРСОНАЖА РАБОТАТЬ НЕ БУДЕТ

// 16
//  создадим переменную, значение возьмем из state
const activeFilter = useSelector(state => state.filters.activeFilter);

// 17
// Создадим функционал filteredHeroes. Он будет похож с функционалом из нашего filteredHeroesSelector 
// грубо говоря Было:
const filteredHeroesSelector = createSelector(
        (state) => state.filters.activeFilter,
        selectAll,
        (filter, heroes) => {
            // console.log(heroes);
            if (filter === "all") {
                // console.log('render');
                return heroes;
            } else {
                return heroes.filter(item => item.element === filter)
            }
        }

    );

// Стало  (Нужно импортировать useMemo из react)

const filteredHeroes = useMemo(() => {
    const filteredHeroes = heroes.slice(); // Копия массива
    if (activeFilter === "all") {
        // console.log('render');
        return filteredHeroes;
    } else {
        return filteredHeroes.filter(item => item.element === activeFilter)
    }
}, [heroes])


// 18
// Далее момоизированное значение filteredHeroes, подставляем сюда:
const elements = renderHeroesList(filteredHeroes);

// Почистим код, от не используемых ф-ций и переменных


//////////////////////////////////////////////////////////////
// Проверим в браузере.  
// Данные (героев) подгружаются, но не фильтры т.к. итоговое значение у нас зависит от heroes, а оно не меняется

// 19
// Добавим  activeFilter в список зависимостей
const filteredHeroes = useMemo(() => {
        const filteredHeroes = heroes.slice(); // Копия массива
        if (activeFilter === "all") {
            // console.log('render');
            return filteredHeroes;
        } else {
            return filteredHeroes.filter(item => item.element === activeFilter)
        }
    }, [heroes, activeFilter])

//////////////////////////////////////////////////////////////
// Проверим в браузере. Данные подгружаются и фильтры, тоже
// НО ВО ВСЕХ СЛУЧАЯХ ДОБАВЛЕНИЕ И УДАЛЕНИЕ ПЕРСОНАЖА РАБОТАТЬ НЕ БУДЕТ





//////////////////////////////////////////////////////////////
------------------------------------------------------------------------------------------
------------------------------------------------------------------------------------------
------------------------------------------------------------------------------------------
// useGetHeroesQuery() - «RTK Query, дай мне результат запроса getHeroes и состояние этого запроса».
// И RTK Query смотрит на твой endpoint: 
getHeroes: builder.query({
    query: () => '/heroes'
})
// И понимает. Нужно выполнить запрос на /heroes.  GET http://localhost:3001/heroes

// Что возвращает useGetHeroesQuery()? ВАЖНО! Он возвращает объект с информацией о запросе.
result.data
result.isLoading
result.isFetching
result.isError
result.error

// Поэтому мы обычно сразу делаем деструктуризацию:
const {
    data,
    isLoading,
    isError
} = useGetHeroesQuery();

// data — это результат успешного запроса.
// isFetching, isLoading, isSuccess, isError - это различные состояния


///////////////////////////////////////////////////////////////////////////
// Чем это отличается от твоего старого createAsyncThunk?
// Раньше у тебя было примерно: 
dispatch(fetchHeroes());

// Дальше:
createAsyncThunk
      ↓
pending
      ↓
request()
      ↓
fulfilled / rejected
      ↓
extraReducers
      ↓
heroes state

// И ты сам обрабатывал:

heroesLoadingStatus
heroes

// ТО С RTK Query ты пишешь:
const {
    data,
    isLoading,
    isError
} = useGetHeroesQuery();

// И RTK Query сам управляет состоянием запроса.
useGetHeroesQuery()
        ↓
RTK Query
        ↓
request
        ↓
кэш + состояние
        ↓
data / isLoading / isError

//  И ещё одна очень важная вещь
// useGetHeroesQuery() не просто делает fetch и забывает про него.
// RTK Query запоминает результат в Redux Store, потому что ты подключил:
[apiSlice.reducerPath]: apiSlice.reducer

// Получается:
React Component
       │
       │ useGetHeroesQuery()
       ▼
   RTK Query
       │
       ├── делает запрос
       │
       ├── хранит результат
       │
       ├── хранит loading
       │
       ├── хранит error
       │
       └── хранит cache
       │
       ▼
   Redux Store
       │
       └── api

///////////////////////////////////////////////////////////////////////////

// Запомни:
// Это разные флаги состояния запроса в RTK Query. Но важный момент: isLoading и isFetching
isLoading
    ↓
"У меня вообще ещё нет данных, и я жду первый результат"

isFetching
    ↓
"Прямо сейчас идёт запрос"

// isLoading Первая загрузка, когда данных ещё нет.
// isFetching Прямо сейчас выполняется запрос, независимо от того, есть ли уже данные.
// Например:
Первый запрос
     ↓
isLoading = true
isFetching = true
     ↓
получили героев
     ↓
isLoading = false
isFetching = false

// А потом RTK Query решил снова запросить героев:
Данные уже есть
     ↓
повторный запрос
     ↓
isLoading = false
isFetching = true
data = старые данные
     ↓
ответ
     ↓
isFetching = false
data = новые данные



///////////////////////////////////////////////////////////////////////////
// Резюме:
// RTK Query — это инструмент Redux Toolkit для получения и изменения данных через API,
//  который сам управляет запросами, состоянием загрузки, ошибками и кэшем.
//  Поэтому при переходе с createAsyncThunk на RTK Query часть твоего кода становится не нужна.
//  Было с createAsyncThunk
Компонент
   │
   ├── useEffect
   │      ↓
   │   dispatch(fetchHeroes())
   │
   └── useDispatch
          ↓
     createAsyncThunk
          ↓
       request()
          ↓
     pending / fulfilled / rejected
          ↓
     extraReducers
          ↓
     Redux state

// И в slice:
heroesLoadingStatus

// плюс:
.addCase(fetchHeroes.pending, ...)
.addCase(fetchHeroes.fulfilled, ...)
.addCase(fetchHeroes.rejected, ...)

------------------------------------------------------------------
// С RTK Query В компоненте:
const {
    data: heroes = [],
    isLoading,
    isError
} = useGetHeroesQuery();

// Для GET-запроса больше не нужны: useEffect, useDispatch, createAsyncThunk
// 4. pending / fulfilled / rejected
// Тебе больше не нужно вручную описывать:
.addCase(fetchHeroes.pending, ...)
.addCase(fetchHeroes.fulfilled, ...)
.addCase(fetchHeroes.rejected, ...)