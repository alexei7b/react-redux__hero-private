// createSlice - объединяет ф-ционал, createAction, createReducer и она возвращает имя нашего среза,
// с котор. мы будем работать
// Удобно тем что не нунжно заделять функционал на отдельные файлы: reducers, action, отдельные сущности 
// Все будет в одном месте
// Но нужно помнить что это тот же Redux, поэтому принцип работы не меняется


// Обычно такие файлы помещают в отдельные папки с дополнением в названии ...Slice (п-р: heroesSlice)

// 1
// Создадим файл в папке heroesList -> heroesSlice.js

// 2
// импортируем createSlice
import { createSlice } from "@reduxjs/toolkit";

// 3
// Добавим initialState, перед  const heroesSlice = createSlice
// ранее это было у нас в reducers
const initialState = {
    heroes: [],
    heroesLoadingStatus: 'idle'
}


// 4
// создаем срез
const heroesSlice = createSlice(

);

// createSlice позволяет в одном месте описать состояние, reducers и автоматически создать actions.
// createSlice - это один объект с настройками, внутри которого есть несколько полей.
// То есть здесь 3 основных поля:
// 1 - name — имя/префикс для action.type  / Да, в этом контексте можно называть name пространством имён,
//      но точнее сказать: name — это namespace/prefix для action.type.
// 2 - initialState — начальное состояние
// 3 - reducers — функции, которые изменяют состояние (обработчики)
// 4 -Есть ещё дополнительные опции, например extraReducers, но это уже отдельная важная тема:


// 5
// добавляем 
const heroesSlice = createSlice({
    name: 'heroes',
    initialState,
    // создание редусеров, тут мы пишем какие события должны происходить внутри наших редюсеров
    reducers: {
        // heroesFetching - тут это actionCreator, : далее действие котор. будет происходить
        heroesFetching: state => {state.heroesLoadingStatus = 'loading'},   

    }
}
);

// 6
// создаем дальше редюсеры

const heroesSlice = createSlice({
    name: 'heroes',     // внутри нашего среза будет создаваться такая конструкция state.heroes
    initialState,    
    reducers: {
        heroesFetching: state => { state.heroesLoadingStatus = 'loading' },
        heroesFetched: (state, action) => {
            state.heroesLoadingStatus = 'idle';
            state.heroes = action.payload
        },
        heroesFetchingError: state => {
            state.heroesLoadingStatus = 'error';
        },
        heroCreated: (state, action) => {
            state.heroes.push(action.payload)
        },
        heroDeleted: (state, action) => {
            state.heroes = state.heroes.filter(item => item.id !== action.payload)
        }
    }
});


=======================================================================================================
=======================================================================================================
=======================================================================================================
// Теория и объясниние что присходит
=======================================================================================================

// Посмотри внимательно:
reducers: {
    heroesFetching: state => {
        state.heroesLoadingStatus = 'loading';
    }
}
// Внутри reducers ты описываешь функцию, которая отвечает за изменение состояния.
// Redux Toolkit называет её caseReducer.
// Но одновременно Redux Toolkit создаёт для неё другую функцию — action creator.

// Когда heroesSlice отработает, она вернет объект с  3 разными свойствами:  name, объект с actons, и так же reducers
// концептуально так:
heroesSlice = {
    name: 'heroes',

    reducer: function ...,   // Главный reducer

    actions: {
        heroesFetching: function ...,
        heroesFetched: function ...,
        heroesFetchingError: function ...,
        heroCreated: function ...,
        heroDeleted: function ...
    },

    caseReducers: {
        heroesFetching: function ...,
        heroesFetched: function ...,
        heroesFetchingError: function ...,
        heroCreated: function ...,
        heroDeleted: function ...
    }
}



// ты получаешь один объект:
heroesSlice
│
├── name
├── reducer   // главный редюсер
├── actions
└── caseReducers

// 1
// name: 'heroes' — это имя твоего slice (части Redux-хранилища).

// reducer - главный редюсер
// Когда ты вызываешь:
const heroesSlice = createSlice({
    name: 'heroes',
    initialState,
    reducers: {
        // твои caseReducers
    }
});

// Redux Toolkit автоматически создаёт главный reducer и помещает его в объект heroesSlice под свойством reducer.
heroesSlice.reducer
// он уже существует, Но пока ты его нигде не используешь. 
// Чтобы передать его в Redux store, нужно экспортировать. Это будет дальше
export default heroesSlice.reducer;


// 3
// reducers — это то, что ты передал в createSlice:  (др. словами это caseReducers)
reducers: {
    heroesFetching: state => {...},
    heroesFetched: (state, action) => {...}
}


// caseReducers Функции, которые описывают изменение состояния (описывает, что делать с состоянием)
state => {
    state.heroesLoadingStatus = 'loading';
}
// А после выполнения createSlice эти функции доступны внутри результата как caseReducers:
heroesSlice.caseReducers

// 4
// А actions создаются автоматически на основе этих reducers:
heroesSlice.actions

// Например:
heroesSlice.actions.heroesFetched

// — это уже action creator.
// Можно представить процесс так
createSlice({
    name: 'heroes',

    reducers: {
        heroesFetched: (state, action) => {
            state.heroes = action.payload;
        }
    }
});

// Redux Toolkit делает примерно следующее:
             createSlice()
                  │
                  ↓
        ┌───────────────────┐
        │   heroesSlice     │
        ├───────────────────┤
        │ name              │ → "heroes"
        │                   │
        │ reducer           │ → reducer для store
        │                   │
        │ actions           │ → heroesFetched()
        │                   │
        │ caseReducers      │ → функция изменения state
        └───────────────────┘

// И самое главное:
heroesSlice.actions.heroesFetched()

// создаёт:
{
    type: 'heroes/heroesFetched',
    payload: ...
}

// А:
heroesSlice.reducer
// — это уже готовый reducer, который ты передаёшь в Redux store.
// Поэтому createSlice можно воспринимать как фабрику: ты даёшь ей name, initialState и reducers,
// а она возвращает тебе готовый объект с actions и reducer, которые можно использовать дальше.


// То есть цепочка:
heroesFetched(heroes)
        ↓
action creator
        ↓
{
    type: 'heroes/heroesFetched',
    payload: heroes
}
        ↓
reducer получает action
        ↓
action.payload
        ↓
state.heroes = action.payload

=======================================================================================================
=======================================================================================================
=======================================================================================================
=======================================================================================================


// 7
// Вытаскиваем и деструктуризируем поля из heroesSlice  
const {actions, reducer} = heroesSlice;

// 8
// Экспортируем reducer, и actionCreator

const { actions, reducer } = heroesSlice;

export default reducer;
export const {
    heroesFetching,
    heroesFetched,
    heroesFetchingError,
    heroCreated,
    heroDeleted
} = actions;


--------------------------------------------------------------------------------

// 9
// Теперь вместо того что бы импортировать в store->index, наш reducers/heroes, мы импортируем созданный Slice
// store -> index.js

// было
import heroes from '../reducers/heroes';

// стало
import heroes from '../components/heroesList/heroesSlice';


// 10
// Можно из наших actions -> index,  удалить функционал:
//  heroesFetching, heroesFetched, heroesFetchingError, heroCreated, heroDeleted

// Но при этом у нас есть там два комплексных actonCreator, которые используют выше перечисленный ф-онал
// Поэтому нужно его импортировать в  этот файл, из heroesSlice
import { heroesFetching, heroesFetched, heroesFetchingError } from "../components/heroesList/heroesSlice";


// 11
// Так же у нас было два  файла в зависимостями от actionCreators (hero)
// HeroesAddForm.js
// было
import { heroCreated } from '../../actions';

// стало
import { heroCreated } from '../heroesList/heroesSlice';


// 12
// HeroesList.js
// Правильный импорт, новых компонентов
// было
import { fetchHeroes, heroDeleted } from '../../actions';

// стало
import { fetchHeroes } from '../../actions';
import { heroDeleted } from './heroesSlice';

// fetchHeroes - это комплексное действие, пока оно остается в actions, то и зависимость должна быть от actions
// но heroDeleted - мы импортируем из др. файла

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим


// Можно даже зайти в папку reducers и удалить файл heroes.js и все должно работать

// ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// ДЗ - Делаем тоже самое для filtes