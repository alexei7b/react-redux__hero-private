// Redux Thunk — это middleware.
// То есть Redux Thunk — это не отдельный вид Redux и не enhancer. Это middleware, 
// которое позволяет передавать в dispatch функции и выполнять внутри них асинхронную логику.
// ПОДРОБНАЯ теория внизу.

// Установим Redux-thunk
npm i redux-thunk --save

// Импортируем в store -> index.js
import ReduxThunk from 'redux-thunk';  // это уже не работает
// вот правильный импорт
import { thunk as ReduxThunk } from 'redux-thunk';

// Включаем ReduxThunk  в работу нашего store
// было
const store = createStore(
    combineReducers({ heroes, filters }),
    compose(
        applyMiddleware(stringMiddleware),
        window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
    )
);

// Стало
const store = createStore(
    combineReducers({ heroes, filters }),
    compose(
        applyMiddleware(ReduxThunk, stringMiddleware),
        window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
    )
);


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 2
// Перейдем  файл HeroesList.js, что бы проверить работоспособность 

// было
    useEffect(() => {
        dispatch("HEROES_FETCHING");

// меняем на 
 useEffect(() => {
        dispatch(heroesFetching);

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим, что все работает правильно 


// 3
// Попробуем ф-ционал ReduxThunk. Допустим у нас есть задача, сделать так,
// что бы фильтры у нас переключались с задержкой HeroesFilters.js
// Т.е. нажали на кнопку и только через 1 сек. идет фильтрация героев.
// Без Middleware - можно было бы обработчик события, который навешен на кнопке, обернуть в setTimeout, типа так
onClick={() => {
    setTimeout(() => {
        dispatch(activeFilterChanged(name));
    }, 1000);
}}

// Но это не очень красивое решение. Можно сделать это более централизованно, через Thunk:

// Заходим в actions, Находим фильтр activeFilterChanged, тут мы будем менять наш фильтр,
// и должны это сделать с какой то задержкой т.к. мы подлючили Redux Thunk — это middleware.
// Мы знаем, что теперь мы можем туда передать не только объект, который возвращается
// из этого actionCreater, но ф-цию. Поэтому мы продолжим цепочку вызовов и пропишем (dispatch)
// было 
export const activeFilterChanged = (filter) => {
    return {
        type: 'ACTIVE_FILTER_CHANGED',
        payload: filter
    }
}

// стало
export const activeFilterChanged = (filter) => (dispatch) => {
    return {
        type: 'ACTIVE_FILTER_CHANGED',
        payload: filter
    }
}

// Т.е. теперь когда запускается actionCreator, 
export const activeFilterChanged = (filter) =>

// он будет возвращать ф-цию, которая в себя принимать будет принимать dispatch и что то делает внутри себя

(dispatch) => {
    return {
        type: 'ACTIVE_FILTER_CHANGED',
        payload: filter
    }
}

// этот момент, нужно понять. dispatch приходи сюда автоматически, (его не нужно импортировать,
// Redux-thunk его сам подставит), и уже будет использоваться внутри этой ф-ции.
// 
// Далее мы должны задиспатчить этот объект, спустя какое то кол-во времени

// было
return {
    type: 'ACTIVE_FILTER_CHANGED',
    payload: filter
}

// стало

export const activeFilterChanged = (filter) => (dispatch) => {
    // setTimeout - запустит какой то ф-ционал, через 1сек
    setTimeout(() => {
        // т.к. dispatch приходит к нам в качестве аргумента, мы его просто вызываем 
        // и во внутрь поместим объект, кторый будет нашим action, ( )
        dispatch({
            type : 'ACTIVE_FILTER_CHANGED',
            payload : filter
        })
    }, 1000)
}

// т.е. теперь мы возвращаем ф-цию, которая через 1сек будет запускать нужный нам dispatch
// происходит это из за того, что Middleware автоматически передает dispatch, в возвращаемую ф-цию
// это дает нам большой простор для фантазии

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим,


// вернем к прежнему состоянию т.к. нам не нужна задержка
export const activeFilterChanged = (filter) => {
    return {
        type: 'ACTIVE_FILTER_CHANGED',
        payload: filter
    }
}

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Задача 2
// У нас есть действие по получению данных с сервера  HeroesList.js

useEffect(() => {
        dispatch(heroesFetching);
        request("http://localhost:3001/heroes")
            .then(data => dispatch(heroesFetched(data)))
            .catch(() => dispatch(heroesFetchingError()))

        // eslint-disable-next-line
    }, []);


// Cмущающие моменты это: 1 - повторение dispatch, 2 - при получении списка героев,
// нам этот участок придется копипастить из компонента в компонент
// Лучше создать одно действие, которое будет включать все эти задачи
// Как раз для этого, мы можем создать actionCreator в виде функции


// 4
// коппируем 
dispatch(heroesFetching);
    request("http://localhost:3001/heroes")
        .then(data => dispatch(heroesFetched(data)))
        .catch(() => dispatch(heroesFetchingError()))


// и в actions -> index.js  Создадим еще одну сущность

export const fetchHeroes = (request) => (dispatch) => {
    dispatch(heroesFetching());
    request("http://localhost:3001/heroes")
        .then(data => dispatch(heroesFetched(data)))
        .catch(() => dispatch(heroesFetchingError()))
}

// Теперь сущность fetchHeroes отвечает сразу за несколько действий (request, heroesFetching, heroesFetched, heroesFetchingError)
// 

// 5
// Нужно подправить импортируемые сущности в heroesList.js
// т.к. теперь один actionCreator fetchHeroes, делает все за нас
import { fetchHeroes, heroDeleted } from '../../actions';

// далее меняем useEffect 
// было
   useEffect(() => {
        dispatch(heroesFetching);
        request("http://localhost:3001/heroes")
            .then(data => dispatch(heroesFetched(data)))
            .catch(() => dispatch(heroesFetchingError()))

    }, []);

// стало
   useEffect(() => {
        dispatch(fetchHeroes(request));
    }, []);

// мы задиспетчили request, в наш actionCreator - fetchHeroes

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим,

// В целом это одна из главных задач Redux-thunk, передавать ф-цию которая потом будет что то делать ассинхронно.


=========================================================================================================================================================================================
=========================================================================================================================================================================================
Разбор создания сущности - fetchHeroes
=========================================================================================================================================================================================
// Создаем переменную (ф-цию), которая принимает в себя request
export const fetchHeroes = (request) =>

// Эта ф-ция должна вернуть, др. ф-цию, которая будет получать dispatch 
export const fetchHeroes = (request) => (dispatch) => 

-------------------------------------------------------------------------------------------------------
Можно переписать без стрелочного синтаксиса:

export const fetchHeroes = (request) => {
    return (dispatch) => {
        // здесь dispatch
    };
};

И ещё более наглядно:

const fetchHeroes = (request) => {
    
    // первая функция возвращает вторую функцию
    return (dispatch) => {
        
    };
};

Поэтому если мы напишем:

fetchHeroes(request)

результатом будет функция:

(dispatch) => {
    
}

А потом Redux Thunk уже передаст этой функции dispatch.
----------------------------------------------------------------------------------------------------------
// То есть:
fetchHeroes(request)
        ↓
   возвращает
        ↓
(dispatch) => { ... }
        ↓
Thunk передаёт сюда dispatch
        ↓
(dispatch) => { ... }
----------------------------------------------------------------------------------------------------------

// и дальше мы возвращаем такой actionCreator в виде ф-ции
dispatch(heroesFetching());
    request("http://localhost:3001/heroes")
        .then(data => dispatch(heroesFetched(data)))
        .catch(() => dispatch(heroesFetchingError()))

=========================================================================================================================================================================================
=========================================================================================================================================================================================
=========================================================================================================================================================================================
// Давай продолжим с нашей аналогией с комнатой, чтобы не ломать картину. Мы уже имеем:
┌──────────────────────────────┐
│            STORE             │
│                              │
│   STATE                      │
│   heroes: [...]              │
│                              │
│   REDUCER                    │
│   «человек»                  │
└──────────────────────────────┘

И у комнаты есть дверь dispatch.
Проблема. Обычный Redux ожидает, что через dispatch ты принесёшь action-объект:
dispatch({
    type: 'HEROES_FETCHING'
});

Но представь, что ты хочешь сказать:

«Подожди, сначала сходи на сервер, получи героев, а потом уже отправь их reducer».

Тогда тебе нужен код, который что-то сделает перед отправкой action.

dispatch(() => {
    // сходить на сервер
    // получить данные
    // dispatch(action)
});

Но обычный Redux не понимает функцию: «Я ждал объект, а ты мне принёс функцию».
Вот здесь появляется Redux Thunk. Redux Thunk — это middleware.
Он стоит перед нашей комнатой: Перед дверью комнаты ставим нашего помощника:

Ты
 ↓
dispatch
 ↓
┌─────────────────────┐
│   Redux Thunk       │
│    «помощник»       │
└─────────────────────┘
 ↓
┌─────────────────────┐
│       STORE         │
│                     │
│      REDUCER        │
│                     │
│       STATE         │
└─────────────────────┘
И Thunk говорит:

«Если мне принесли обычный action — хорошо, пропускаю дальше.
Если мне принесли функцию — я сам её выполню». «Ага, я умею работать с функциями». Например:

dispatch(() => {
    console.log('Привет');
});

Теперь:

В dispatch приходит функция.

Redux Thunk её ловит:
dispatch(function)
        ↓
   Redux Thunk
        ↓
   «Ага, это функция»
        ↓
     выполняю её
        ↓
   запрос на сервер
        ↓
получили heroes
        ↓
dispatch({
   type: 'HEROES_FETCHED',
   payload: heroes
})
        ↓
   Redux Thunk
        ↓
      STORE
        ↓
     REDUCER





А теперь самое интересное
Функция может сама обратиться к dispatch. Например:

const myThunk = () => {
    return (dispatch) => {
        console.log('Я что-то сделал');

        dispatch({
            type: 'HEROES_FETCHED'
        });
    };
};

Ты:
dispatch(myThunk());


Что происходит?
Ты
 │
 │ dispatch(функция)
 ↓
┌──────────────────┐
│      THUNK       │
│                  │
│ «Это функция!»   │
│                  │
│ вызываю её       │
└──────────────────┘
        │
        ↓
   функция начинает
   работать
        │
        │ dispatch(...)
        ↓
┌──────────────────┐
│      STORE       │
│                  │
│     REDUCER      │
└──────────────────┘


То есть Thunk нужен для того, чтобы функция могла находиться внутри dispatch и сама решать,
когда и какой настоящий action отправить дальше.

----------------------------------------------------------------------------------

Сравни две ситуации
Без Thunk:
dispatch({
    type: 'HELLO'
});
Ты сразу передал action.

С Thunk:
dispatch(() => {
    // сначала что-то делаем

    dispatch({
        type: 'HELLO'
    });
});

Ты передал инструкцию, а не action.
И Thunk говорит:

«Хорошо, я выполню твою инструкцию. А когда ты внутри неё сделаешь dispatch настоящего action — я пропущу его дальше».
Вот это и есть вся суть Redux Thunk.

----------------------------------------------------------------------------------
Закрепим одной мыслью, без новых деталей:
Обычный dispatch принимает action-объект. Redux Thunk позволяет передать в dispatch функцию.
То есть:
dispatch({
    type: 'HELLO'
});

— обычный путь.

А:
dispatch(() => {
    // что-то делаем

    dispatch({
        type: 'HELLO'
    });
});

— путь через Thunk.

И наша аналогия:

Ты
 ↓
dispatch
 ↓
THUNK
 │
 ├── если action → пропускает дальше
 │
 └── если функция → выполняет её
                      │
                      ↓
                 dispatch(action)
                      │
                      ↓
                    STORE
                      │
                      ↓
                   REDUCER



Самая важная мысль
Thunk позволяет сделать dispatch асинхронным.
Асинхронные запросы — это уже просто один из случаев, где функция/thunk становится особенно полезной.

Обычный Redux:
dispatch
   ↓
action
   ↓
reducer
---------------------------------------
С Thunk:
dispatch
   ↓
функция (thunk)
   ↓
делаем какую-то работу
   ↓
dispatch(action)
   ↓
reducer