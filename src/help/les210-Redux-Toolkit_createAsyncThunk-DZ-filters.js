// createAsyncThunk — это инструмент Redux Toolkit для асинхронных операций, например запросов к API.
// Если совсем просто:
// createAsyncThunk позволяет описать асинхронную операцию (например, fetch),
// а Redux Toolkit автоматически создаёт actions для состояний этой операции: pending, fulfilled, rejected.

// actions -> index.js
// Старый спостоб организации запросов
export const fetchHeroes = (request) => (dispatch) => {
    dispatch(heroesFetching());

    request("http://localhost:3001/heroes")
        .then(data => dispatch(heroesFetched(data)))
        .catch(() => dispatch(heroesFetchingError()));
}

// Это thunk вручную написанный тобой. Когда ты делаешь:
dispatch(fetchHeroes(request));


// cхема работы такая

dispatch(fetchHeroes(request))
        ↓
fetchHeroes(request)
        ↓
dispatch(heroesFetching())
        ↓
request(...)
        ↓
       ┌───────────────┐
       │               │
    success          error
       │               │
       ↓               ↓
heroesFetched   heroesFetchingError


// А createAsyncThunk делает примерно то же самое автоматически. 
// C дополнительными возможностями для работы с промисами
--------------------------------------------------------------------------------------------------

// 1
// Создадим такой же fetchHeroes, но только в файле heroesSlice.js
// импортируем сущность - createAsyncThunk
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// 2
// Добавим хук useHttp 
import { useHttp } from '../../hooks/http.hook';

// 3
// В файле HeroesList.js
// Мы использовали такой импорт 
// было 
import { createSelector } from 'reselect';

// стало
import { createSelector } from "@reduxjs/toolkit";

// Разница небольшая, потому что Redux Toolkit использует reselect внутри себя.
// в современном Redux Toolkit дают тебе один и тот же механизм создания memoized selectors.
// Почему тогда есть два варианта? reselect — это отдельная библиотека:
// Она специально предназначена для селекторов и мемоизации. А Redux Toolkit реэкспортирует createSelector
// То есть Redux Toolkit фактически предоставляет удобный доступ к этому инструменту.

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим. Ничего не дожно сломаться


// 4
// heroesSlice.js
// Создаем ф-цию - fetchHeroes, при помощи createAsyncThunk
const fetchHeroes = createAsyncThunk(
    
);

// createAsyncThunk — это функция из Redux Toolkit, которая помогает выполнять асинхронные операции 
// (HTTP-запросы, получение данных с сервера и т. д.) и автоматически управлять их состояниями в Redux.

// 1. Какую проблему решает createAsyncThunk?
// У тебя есть примерно такой код:
export const fetchHeroes = (request) => (dispatch) => {
    dispatch(heroesFetching());

    request("http://localhost:3001/heroes")
        .then(data => dispatch(heroesFetched(data)))
        .catch(() => dispatch(heroesFetchingError()));
}

// А в heroesSlice у тебя три reducer:
heroesFetching
heroesFetched
heroesFetchingError

// Получается, ты самостоятельно управляешь тремя состояниями запроса:
// Начало загрузки.
// Успешное получение данных.
// Ошибка при получении данных.
// Это нормальный подход. Но Redux Toolkit предлагает более удобный инструмент — createAsyncThunk.

// Он автоматически создаёт три action для каждого асинхронного запроса:
pending    // - Запрос начался
fulfilled  // - Запрос успешно завершился
rejected   // - Запрос завершился ошибкой

// То есть тебе больше не нужно самостоятельно создавать эти три action.


// У createAsyncThunk два основных аргумента:
// Первый — название операции (typePrefix).
// Второй — асинхронная функция, которая выполняет запрос и возвращает результат.

// Обрати внимание на return data.
// Именно эти данные попадут в action.payload при успешном завершении запроса.




// 1. Первый аргумент — typePrefix
'heroes/fetchHeroes'
// Это строка, которая говорит Redux Toolkit: Как назвать это асинхронное действие?
// Это имя/тип thunk.
// Но сейчас пока просто запомни: — первый аргумент createAsyncThunk.
'heroes/fetchHeroes'
 // Redux Toolkit на основе этого имени автоматически создаёт три action-типа:
heroes/fetchHeroes/pending
heroes/fetchHeroes/fulfilled
heroes/fetchHeroes/rejected

// 2. Второй аргумент — payloadCreator
// Вот это:
async () => {
    // запрос
}
// Это функция, которую createAsyncThunk будет выполнять.
// И вот здесь важный момент. Второй аргумент — это не результат запроса. Это функция, которую мы передаём.
// И мы должны тут реализовать, тот ф-ционал, который был в fetchHeroes: т.е. по факту просто запрос
 request("http://localhost:3001/heroes")

// 5
// heroesList.js
// Создадим ф-цию fetchHeroes и добавим request в нее
const fetchHeroes = createAsyncThunk(
    'heroes/fetchHeroes',    // Это название операции, или typePrefix.
                             // Redux Toolkit использует его для автоматического создания трёх типов actions:
    () => {
        const { request } = useHttp();
        return request("http://localhost:3001/heroes");
    }
);

// Теперь ВАЖНО! эта команда createAsyncThunk - возвращает нам не один actionCreator, 
// который мы помещаем тут fetchHeroes, а возвращает 3 actionCreator-а, которые мы можем 
// использовать для работы, это: pending, fulfilled, rejected
heroes/fetchHeroes/pending
heroes/fetchHeroes/fulfilled
heroes/fetchHeroes/rejected

// Теперь fetchHeroes — это уже не твоя старая функция с (request) => (dispatch) => ....
// Это специальный thunk, созданный Redux Toolkit.
// Его можно вызвать так:
dispatch(fetchHeroes());

// И Redux Toolkit самостоятельно:
// Отправит pending.
// Выполнит асинхронную функцию.
// Получит результат.
// Отправит fulfilled или rejected.
// Но пока мы не подключили обработчики этих actions в heroesSlice, состояние heroesLoadingStatus обновляться не будет.




-------------------------------------------------------------------
createAsyncThunk
       │
       │ принимает
       ↓
┌──────────────────────────────┐
│ 'heroes/fetchHeroes'         │ ← 1
│ async () => {...}            │ ← 2
└──────────────────────────────┘
       │
       │ возвращает
       ↓
   fetchHeroes
       │
       │ вызываем
       ↓
dispatch(fetchHeroes())
       │
       ↓
async () => {...}
       │
       ↓
     запрос

-------------------------------------------------------------------

// 6
// Теперь у нас две задачи: 
// 1- обработать эти 3-и actionCreator
// 2 - запустить fetchHeroes в нужном месте



// Обрабатываем 3 actionCreator
// И вот эти три состояния тебе нужно обработать в heroesSlice 
// heroesSlice.js
// структура такая
extraReducers: (buider) => {
        buider
            .addCase(fetchHeroes.pending, state => { state.heroesLoadingStatus = 'loading' })
    }

-------------------------------------------------------------------
// Пояснение
-------------------------------------------------------------------
// Почему extraReducers, а не reducers?
// Потому что ты не создавал эти actions самостоятельно внутри: reducers: {}
// Они создаются createAsyncThunk:
const fetchHeroes = createAsyncThunk(
    'heroes/fetchHeroes',
    ...
);

// Поэтому createSlice говорит:
reducers
    ↓
мои собственные actions

extraReducers
    ↓
actions, созданные где-то снаружи
-------------------------------------------------------------------
createAsyncThunk
      │
      └── fetchHeroes
             │
             ├── pending
             ├── fulfilled
             └── rejected
                         │
                         ↓
                   extraReducers
                         │
                         ↓
                    heroesSlice
-------------------------------------------------------------------


// builder — это объект-помощник, который Redux Toolkit передаёт тебе, чтобы ты мог описать, на какие actions должен реагировать reducer.
// Можно представить builder как конструктор правил
// То есть ты говоришь: builder, добавь правило: если пришёл fetchHeroes.pending, выполни эту функцию.
builder
   │
   └── addCase
          │
          ├── какой action слушаем?
          │       ↓
          │   fetchHeroes.pending
          │
          └── что делать?
                  ↓
              state => {...}

-------------------------------------------------------------------

// 7
// Далее обработаем fulfilled, rejected и .addDefaultCase()
reducers: {
    ....
},
extraReducers: (buider) => {
    buider
        .addCase(fetchHeroes.pending, state => { state.heroesLoadingStatus = 'loading' })
        .addCase(fetchHeroes.fulfilled, (state, action) => {
            state.heroesLoadingStatus = 'idle';
            state.heroes = action.payload
        })
        .addCase(fetchHeroes.rejected, state => {
            state.heroesLoadingStatus = 'error';
        })
        .addDefaultCase(() => {})
}

// 8
// Можно убрать часть функционала (старого) из heroesSlice: 
// heroesFetching, heroesFetched,heroesFetchingError, 
// весь код
const heroesSlice = createSlice({
    name: 'heroes',
    initialState,
    reducers: {
        
        heroCreated: (state, action) => {
            state.heroes.push(action.payload)
        },
        heroDeleted: (state, action) => {
            state.heroes = state.heroes.filter(item => item.id !== action.payload)
        }
    },
    extraReducers: (buider) => {
        buider
            .addCase(fetchHeroes.pending, state => { state.heroesLoadingStatus = 'loading' })
            .addCase(fetchHeroes.fulfilled, (state, action) => {
                state.heroesLoadingStatus = 'idle';
                state.heroes = action.payload
            })
            .addCase(fetchHeroes.rejected, state => {
                state.heroesLoadingStatus = 'error';
            })
            .addDefaultCase(() => { })
    }
});


// 9
// Для того что бы мы могли использовать fetchHeroes, где то снаружи, мы дожны проиписать export
export const fetchHeroes = createAsyncThunk(
    'heroes/fetchHeroes',
    () => {
        const { request } = useHttp();
        return request("http://localhost:3001/heroes");
    }
);


// 10
// Переходим в HeroesList.js, потому что именно там мы делали запрос, что бы получать всех персонажей
// ранее мы импортировали fetchHeroes из actions, теперь будем из heroesSlice
// было
import { fetchHeroes } from '../../actions';
import { heroDeleted } from './heroesSlice';

// стало
import { heroDeleted, fetchHeroes } from './heroesSlice';



// 11
// и теперь request нам передавать не нужно, т.к. он уже есть внутри среза heroesSlice
// было
useEffect(() => {
    dispatch(fetchHeroes(request));
}, []);

// стало
useEffect(() => {
    dispatch(fetchHeroes());
}, []);


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим, будет ошибка
// Хотя мы видим что actins запускаются: 

// Свазанно это с тем что в http.hook.js, мы наш запрос оборачиваем в useCallback
// а внутри нашего среза createAsyncThunk, мемоизированная ф-ция обрабатываться не будет
// поэтому уберем ее

// 11
// http.hook.js
// было
const request = useCallback(async (url, method = 'GET', body = null, headers = {'Content-Type': 'application/json'}) => {
    try {
        const response = await fetch(url, {method, body, headers});

        if (!response.ok) {
            throw new Error(`Could not fetch ${url}, status: ${response.status}`);
        }

        const data = await response.json();

        return data;
    } catch(e) {
        throw e;
    }
}, []);


// стало
const request = async (url, method = 'GET', body = null, headers = { 'Content-Type': 'application/json' }) => {
        try {
            const response = await fetch(url, { method, body, headers });

            if (!response.ok) {
                throw new Error(`Could not fetch ${url}, status: ${response.status}`);
            }

            const data = await response.json();

            return data;
        } catch (e) {
            throw e;
        }
    };

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим,  devTools




// 12
// Функция fetchHeroes, может быть полностью удалена из actions / index.js
// было
import { heroesFetching, heroesFetched, heroesFetchingError } from "../components/heroesList/heroesSlice";
import { filtersFetching, filtersFetched, filtersFetchingError } from "../components/heroesFilters/filterSlice";

export const fetchHeroes = (request) => (dispatch) => {
    dispatch(heroesFetching());
    request("http://localhost:3001/heroes")
        .then(data => dispatch(heroesFetched(data)))
        .catch(() => dispatch(heroesFetchingError()))
}

export const fetchFilters = (request) => (dispatch) => {
    dispatch(filtersFetching());
    request("http://localhost:3001/filters")
        .then(data => dispatch(filtersFetched(data)))
        .catch(() => dispatch(filtersFetchingError()))
}



// Стало
import { filtersFetching, filtersFetched, filtersFetchingError } from "../components/heroesFilters/filterSlice";


export const fetchFilters = (request) => (dispatch) => {
    dispatch(filtersFetching());
    request("http://localhost:3001/filters")
        .then(data => dispatch(filtersFetched(data)))
        .catch(() => dispatch(filtersFetchingError()))
}



// ДЗ сделать тоже самое с filters


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим,  devTools

dispatch(fetchHeroes())
        ↓
heroes/fetchHeroes/pending
        ↓
.addCase(fetchHeroes.pending, ...)
        ↓
heroesLoadingStatus = 'loading'
        ↓
request(...)
        ↓
heroes/fetchHeroes/fulfilled
        ↓
.addCase(fetchHeroes.fulfilled, ...)
        ↓
heroesLoadingStatus = 'idle'
heroes = action.payload

---------------------------------------------------------
// учебном смысле это можно назвать архитектурой потока данных,
// но точнее сказать — это жизненный цикл (lifecycle) асинхронного thunk в Redux Toolkit.

React
  │
  │ dispatch
  ▼
createAsyncThunk
  │
  │ request
  ▼
API
  │
  │ result
  ▼
pending / fulfilled / rejected
  │
  ▼
extraReducers
  │
  ▼
Redux Store
  │
  │ useSelector
  ▼
React
---------------------------------------------------------
// Да. Для твоего текущего приложения архитектуру лучше видеть так:
                         ┌─────────────────────┐
                         │     React UI        │
                         │   HeroesList.jsx     │
                         └──────────┬──────────┘
                                    │
                         dispatch(fetchHeroes())
                                    │
                                    ▼
                    ┌───────────────────────────┐
                    │    createAsyncThunk       │
                    │      fetchHeroes()        │
                    └─────────────┬─────────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │                           │
                    ▼                           ▼
                 pending                     request()
                    │                           │
                    │                           ▼
                    │                     ┌───────────┐
                    │                     │    API    │
                    │                     │ /heroes   │
                    │                     └─────┬─────┘
                    │                           │
                    │                    ┌──────┴──────┐
                    │                    │             │
                    │                 success       error
                    │                    │             │
                    │                    ▼             ▼
                    │                fulfilled     rejected
                    │                    │             │
                    └────────────┬───────┴─────────────┘
                                 │
                                 ▼
                    ┌───────────────────────────┐
                    │      extraReducers        │
                    │                           │
                    │ pending   → loading       │
                    │ fulfilled → heroes=data   │
                    │ rejected  → error         │
                    └─────────────┬─────────────┘
                                  │
                                  ▼
                    ┌───────────────────────────┐
                    │       Redux Store         │
                    │                           │
                    │ heroes: [...]             │
                    │ heroesLoadingStatus       │
                    └─────────────┬─────────────┘
                                  │
                            useSelector()
                                  │
                                  ▼
                    ┌───────────────────────────┐
                    │        React UI           │
                    │                           │
                    │ отображает героев         │
                    └───────────────────────────┘

///////////////////////////////////////////////////////////////////////////////////////////
// А роли компонентов такие:
┌───────────────┐
│ React         │ ← показывает данные
└───────┬───────┘
        │ dispatch
        ▼
┌───────────────┐
│ createAsync   │ ← выполняет асинхронную операцию
│ Thunk         │
└───────┬───────┘
        │ HTTP
        ▼
┌───────────────┐
│ API / db.json │ ← источник данных
└───────┬───────┘
        │ response
        ▼
┌───────────────┐
│ extraReducers │ ← меняет Redux state
└───────┬───────┘
        │
        ▼
┌───────────────┐
│ Redux Store   │ ← хранит состояние
└───────┬───────┘
        │ useSelector
        ▼
┌───────────────┐
│ React         │
└───────────────┘