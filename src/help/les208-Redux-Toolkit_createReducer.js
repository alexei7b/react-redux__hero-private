// createReducer — тоже функция из Redux Toolkit, и она отвечает уже за reducer, 
// то есть за изменение state в ответ на action.
// А зачем createReducer, если есть createSlice?

// Вот это очень важный момент.
// createSlice внутри себя фактически решает задачу createReducer + createAction.
// Именно поэтому при изучении Redux Toolkit createSlice обычно намного важнее createAction и createReducer по отдельности.

// Главное преимущество createReducer перед старым способом — меньше шаблонного кода и более удобное описание того,
// что делать с каждым action.


// 1
// Переделаем старый reducer с помощью createReducer
// reducers -> heroes.js
// import
import { createReducer } from "@reduxjs/toolkit"

// 2
// Если мы хотим использовать createReducer, нам понадобятся actionCreator, 
// которые будут импортированны в этот reducer
// Делается это для того что бы мы могли эти ф-ции подвязывать автомтически к редюсерам, и избегали копи-паст
import {
    heroesFetching,
    heroesFetched, 
    heroesFetchingError,
    heroCreated,
    heroDeleted
} from '../actions';


// 3
// Создаем reducer, старый heroes - закоментируем

const heroes = createReducer(initialState, builder => {

});

// createReducer получает два аргумента: initialState, builder => {}
// 1 - говорит: «Вот с какого состояния начинаем».
// 2 - «Вот здесь я буду описывать, как изменять это состояние в ответ на actions».

// 3. А что такое builder? означает: «Я получаю объект builder». То есть Redux Toolkit сам вызовет эту функцию
// и передаст туда специальный объект.
// Через него ты описываешь: какой action → какое изменение state

const heroes = createReducer(
    initialState,  // какое состояние у нас изначально
    builder => {   // здесь описываем реакции на actions

    }
);

// 3
// 
const heroes = createReducer(initialState, builder => {
    builder
        // какой action → какое изменение state (builder.addCase(...)) «Когда придёт этот action, выполни эту функцию».
        .addCase(heroesFetching, state => {
            state.heroesLoadingStatus = 'loading'
        })
});

// читается так:
// «Создай reducer для initialState. Если Redux получит action heroesFetching, измени heroesLoadingStatus с 'idle' на 'loading'.»

// То есть:
HEROES_FETCHING
       ↓
   addCase
       ↓
изменить heroesLoadingStatus

//  state => { ... } Это функция, которая получает текущий state.

// то цепочка такая:
dispatch(heroesFetching())
          ↓
{ type: 'HEROES_FETCHING' }
          ↓
       reducer
          ↓
  builder.addCase(...)
          ↓
state.heroesLoadingStatus = 'loading'
          ↓
новый state
--------------------------------------------------------------------------------------
// То есть условно Redux Toolkit сделает:
state = {
    heroes: [],
    heroesLoadingStatus: 'idle'
};

// и передаст его сюда:
state => {
    state.heroesLoadingStatus = 'loading'
}


// 6. Важный момент: почему можно писать state.heroesLoadingStatus =?
// В обычном Redux мы бы написали примерно:
return {
    ...state,
    heroesLoadingStatus: 'loading'
};

// А в Redux Toolkit можно:

state.heroesLoadingStatus = 'loading';

// выглядит как мутация существующего объекта state, а Redux рекомендует state не мутировать.
// Потому что RTK использует Immer.
// Ты пишешь код так, будто изменяешь state напрямую (мутируешь): 
// а Immer под капотом создаёт новый state, сохраняя правила Redux по immutable state.
--------------------------------------------------------------------------------------
// ВАЖНО! Когда мы произовдим мутацию 
state.heroesLoadingStatus = 'loading';
// мы не используем return, т.к. Immer не сработает
--------------------------------------------------------------------------------------
--------------------------------------------------------------------------------------

// 7 
// Продолжным делать др. case
// heroesFetched   - тут уже нам приходит 2-а агрумента: 1 - state, 2 - action
.addCase(heroesFetched, (state, action) => {
    state.heroesLoadingStatus = 'idle';    // переключим в 'idle'
    state.heroes = action.payload          // 
})


=======================================================================================================
=======================================================================================================
// Пояснение: 
// Вот здесь самое главное.
state.heroes = action.payload

// Допустим, сервер вернул:

[
    { id: 1, name: 'Batman' },
    { id: 2, name: 'Superman' }
]

// И ты сделал:

dispatch(heroesFetched(data))

// Тогда:

action.payload

// будет содержать:

[
    { id: 1, name: 'Batman' },
    { id: 2, name: 'Superman' }
]

// И строка:

state.heroes = action.payload;

// положит эти данные в Redux state:

{
    heroes: [
        { id: 1, name: 'Batman' },
        { id: 2, name: 'Superman' }
    ],
    heroesLoadingStatus: 'idle'
}
=======================================================================================================
// В итоге весь процесс выглядит так
dispatch(heroesFetching())
        ↓
heroesLoadingStatus = 'loading'
        ↓
запрос к серверу
        ↓
сервер вернул героев
        ↓
dispatch(heroesFetched(data))
        ↓
heroesFetched reducer
        ↓
heroesLoadingStatus = 'idle'
heroes = action.payload
=======================================================================================================
=======================================================================================================

// 8
// heroesFetchingError
.addCase(heroesFetchingError, state =>{
    state.heroesLoadingStatus = 'error';
})


// 9
// heroesCreated
// В старом коде, мы делали так
// было
case 'HERO_CREATED':
    return {
        ...state,
        heroes: [...state.heroes, action.payload]  /// тут к старому массиву heroes, добавляли нов. элемент
    }


// стало
.addCase(heroCreated, (state, action) =>{
    state.heroes.push(action.payload)
})


// 10
// heroDeleted
.addCase(heroDeleted, (state, action) =>{
    state.heroes = state.heroes.filter(item => item.id !== action.payload)
})

// 11
// .addDefaultCase

// было
default: return state

// стало
.addDefaultCase(() => { });

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим, должны получить ошибку

Uncaught Error: `builder.addCase` cannot be called with an empty action type

// Это связанно с actions. Мы переделали в новый формат эти actins: heroesFetching, heroesFetched
// Нужно переделать так же и остальные: heroesFetchingError, heroCreated, heroDeleted

// 12
export const heroesFetchingError = createAction('HEROES_FETCHING_ERROR');
export const heroCreated = createAction('HERO_CREATED');
export const heroDeleted = createAction('HERO_DELETED');


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим, должно работать

==============================================
// Весь код

import { createReducer } from "@reduxjs/toolkit";

const initialState = {
    heroes: [],
    heroesLoadingStatus: 'idle'
}

const heroes = createReducer(initialState, builder => {
    builder
        .addCase(heroesFetching, state => {
            state.heroesLoadingStatus = 'loading'
        })
        .addCase(heroesFetched, (state, action) => {
            state.heroesLoadingStatus = 'idle';
            state.heroes = action.payload
        })
        .addCase(heroesFetchingError, state => {
            state.heroesLoadingStatus = 'error';
        })
        .addCase(heroCreated, (state, action) => {
            state.heroes.push(action.payload)
        })
        .addCase(heroDeleted, (state, action) => {
            state.heroes = state.heroes.filter(item => item.id !== action.payload)
        })
        .addDefaultCase(() => { });
});

export default heroes;

=======================================================================================================
// ВАЖНО! Далее 2 варинат, но код не рабочий
=======================================================================================================
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Но Redux Toolkit убрал поддержку такого синтаксиса. Теперь только через 

builder => {

}


// Cуществует и др. способ (2)-варинат,  создание команды createReducer,  -  
// Но Redux Toolkit убрал поддержку такого синтаксиса.
// он будет короче, но работать будет только в нативном JS. C TypeScript работать не будет
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Но Redux Toolkit убрал поддержку такого синтаксиса.

// 
// Мы так же создаем createReducer, но В первом варианте, 2-агрумент был builder, 
// а во втором быдет объект, ключами котор. будут actionCreater, а их св-ва уже выполняемыми действиями

// Было
const heroes = createReducer(initialState, builder => {
    builder
        .addCase(heroesFetching, state => {
            state.heroesLoadingStatus = 'loading'
        })

// Cтало
const heroes = createReducer(initialState, {
    [heroesFetching]: state => { // ключи котор. будут actionCreater, а их св-ва уже выполняемыми действиями
        state.heroesLoadingStatus = 'loading'
        },
    }
);

// тут state => {} - фигурные скобки - это обязательное действие, таким образом мы не возвращем это значение,
// а выполняем ф-ционал, внутри функции
[heroesFetching]: state => {state.heroesLoadingStatus = 'loading'}


// 
// Делаем для др. actionCreator
const heroes = createReducer(initialState, {
    [heroesFetching]: state => {state.heroesLoadingStatus = 'loading'},
    [heroesFetched]: (state, action) => {
        state.heroesLoadingStatus = 'idle';
        state.heroes = action.payload
    },
    [heroesFetchingError]: state => {
        state.heroesLoadingStatus = 'error';
    },
    [heroCreated]: (state, action) => {
        state.heroes.push(action.payload)
    },
    [heroDeleted]: (state, action) => {
        state.heroes = state.heroes.filter(item => item.id !== action.payload)
    }
}
);


// 
// Дефолтный кейс
// В этом createReducer, есть еще 2 агрумента (3 и 4)
// 3 - это массив функций сравнения, который нам пока не нужен, поэтому мы оставим его пустым
// 4 - и ф-ция по действию по умолчанию
const heroes = createReducer(initialState, {
    [heroesFetching]: state => {
        state.heroesLoadingStatus = 'loading'
    },
    [heroesFetched]: (state, action) => {
        state.heroesLoadingStatus = 'idle';
        state.heroes = action.payload
    },
    [heroesFetchingError]: state => {
        state.heroesLoadingStatus = 'error';
    },
    [heroCreated]: (state, action) => {
        state.heroes.push(action.payload)
    },
    [heroDeleted]: (state, action) => {
        state.heroes = state.heroes.filter(item => item.id !== action.payload)
    }
},
    [],
    state => state
);


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим,