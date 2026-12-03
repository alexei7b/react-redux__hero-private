
// Redux Toolkit (RTK) — это официальный набор инструментов для работы с Redux, 
// который сильно упрощает написание Redux-кода.
// Если очень просто:
// Redux Toolkit нужен, чтобы удобнее хранить и изменять глобальное состояние приложения.
// Зачем он появился?
// Классический Redux требовал довольно много кода.
// Например, чтобы изменить состояние, обычно нужно было отдельно создавать:

// action
const ADD_HERO = 'ADD_HERO';

const addHero = (hero) => ({
    type: ADD_HERO,
    payload: hero
});

// потом писать reducer:

const reducer = (state, action) => {
    switch (action.type) {
        case ADD_HERO:
            return {
                ...state,
                heroes: [...state.heroes, action.payload]
            };

        default:
            return state;
    }
};

// И всё это нужно было правильно связать.
// Redux Toolkit убирает большую часть этого шаблонного кода.
// Например, вместо этого:

const addHero = (hero) => ({
    type: 'ADD_HERO',
    payload: hero
});

// можно написать через createSlice:

const heroesSlice = createSlice({
    name: 'heroes',

    initialState: {
        heroes: []
    },

    reducers: {
        addHero(state, action) {
            state.heroes.push(action.payload);
        }
    }
});

// RTK сам создаст action creator'ы и reducer.

=========================================================================================================================================================================================
=========================================================================================================================================================================================
=========================================================================================================================================================================================

// 1
// Нужно установить Redux Toolkit, но он уже у нас устанволин изначально, через команду
// Это делается из пустого проекта
npx create-react-app  my-app --template redux    // --template redux заготовка ориентированная на работу с redux

// в JSON, можно проверить
"@reduxjs/toolkit": "^2.2.5",


// 2
// configureStore — это функция из Redux Toolkit, которая создаёт и настраивает Redux store.
// Если совсем просто:
// Store — это место, где хранится глобальный state приложения.
// configureStore — способ этот store создать.

// Включим configureStore в наш store -> index.js
import { configureStore } from '@reduxjs/toolkit';

// Было
// Старый store закоментируем, и будем сравнивать создавая новый store
// const store = createStore(
//     combineReducers({ heroes, filters }),
//     compose(
//         applyMiddleware(ReduxThunk, stringMiddleware),
//         window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
//     )
// );

// 3
// Создаем новый store
------------------------------------------------------------------------------------------------------------------------

------------------------------------------------------------------------------------------------------------------------
//  configureStore - принимает в себя объект с настройками
const store = configureStore({
    // самое главное поле это reducer, где мы создаем пары ключ-значение, к которым будем обращаться
    // конкретно тут передаем два клуча, т.к. значения те же
    reducer: { heroes, filters },
    // далее передаем наши Middleware, по документации здесь это массив
    middleware: [ReduxThunk, stringMiddleware],
    // далее избавляемся от этой большой строки window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
    // для этого есть спец. св-во devTools
    // и тут условие если у нас режим не 'production', то devTools - будет включен
    devTools: process.env.NODE_ENV !== 'production',
})


------------------------------------------------------------------------------------------------------------------------

// В Toolkit - пошли немного дальше, Thunk есть почти во всех проектах,
//  поэтому в Toolkit уже включены часть самых используемых Middleware
https://redux-toolkit.js.org/api/configureStore                           - документация

// Redux Toolkit по умолчанию добавляет стандартные middleware, включая Redux Thunk.
// Поэтому тебе не нужно отдельно писать:

applyMiddleware(thunk)

// Как это делалось в старом Redux.

------------------------------------------------------------------------------------------------------------------------

// 4
// Переделаем этот middleware
// было
middleware: [ReduxThunk, stringMiddleware],

// стало
middleware: getDefaultMiddleware => getDefaultMiddleware().concat(stringMiddleware),

// Ты говоришь configureStore:
// «Настрой middleware вот таким образом».
 getDefaultMiddleware
// Это функция, которую Redux Toolkit передаёт тебе автоматически.
// getDefaultMiddleware — это функция из Redux Toolkit,
// которая возвращает набор middleware, которые RTK считает полезными и безопасными по умолчанию.

getDefaultMiddleware

// Можно воспринимать как:
// «Функция, которая умеет вернуть стандартный набор middleware от Redux Toolkit».
// Когда ты пишешь:

getDefaultMiddleware()

// ты получаешь этот стандартный набор.
// В нём, в частности, есть Thunk.
// То есть:

getDefaultMiddleware()

примерно означает:
[thunk, ...другие стандартные middleware]

-------------------------------------------
3. .concat(stringMiddleware)

// Теперь ты берёшь стандартный набор:

getDefaultMiddleware()

// и добавляешь к нему свой middleware:

.concat(stringMiddleware)

// Получается примерно:

[thunk, другие стандартные middleware, stringMiddleware]

// То есть ты не заменяешь стандартные middleware, а добавляешь к ним свой.


// 5
// Спокойно можем удалить все зависимости, которые были:
import { thunk as ReduxThunk } from 'redux-thunk';
import { createStore, combineReducers, compose, applyMiddleware } from 'redux';


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим, все должно работать точно так же. Только код стал проще

// Вывод: Redux Toolkit - позволяет писать код более удобнее и локаничнее, 
// он ничего не вносит в логику работы с хранилищем. А просто дает удобные инструменты для написания кода