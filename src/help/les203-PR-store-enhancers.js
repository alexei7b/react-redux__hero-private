// Улучшение store и добавление ему новых возможностей  Store enhancers
// В Redux store enhancers — это механизм, позволяющий расширять или изменять поведение store,
// не переписывая сам Redux.

// HeroesList.js
// в dispatch мы передаем ф-цию, но если мы передадим строку, будет ошибка
useEffect(() => {
        dispatch(heroesFetching());

// Например если написать так, сразу передав строку, то будет ошибка
        dispatch("HEROES_FETCHING");


// 1
// Расширим возможности нашего store -> index.js
// Здесь ты добавил собственный enhancer (расширитель) Redux, который изменяет поведение dispatch.
const enhancer = (createStore) => () => {
    const store = createStore();
}

// Говорим что переменная enhancer, будет принимать в себя (createStore) и дальше возвращать новую ф-цию: () => {}
// Внутри этой ф-ции мы создаем store, при помощи createStore();
const store = createStore();

// 2
// Мы хотим что бы в эту ф-цию, которая возвращается, приходили какие то аргументы (...args)
const enhancer = (createStore) => (...args) => {

    const store = createStore();
}


// 3
// Дальше идет шаблонный код, который включен в большенство решений. Напишем только маленькую часть


const enhancer = (createStore) => (...args) => {

    const store = createStore(...args);
    // Мы работаем со всем store, но конкретно в данном случе будем менять только dispatch

    // 4
    // сохраним оригинальный dispatch, который принимает в себя только объект
    const oldDispatch = store.dispatch;

    // 5
    // далее берем оригинальный dispatch и меняем его значение
    // Мы говорим что это будет ф-ция которая принимает в себя какой то action (действие)
    store.dispatch = (action) => {
    	// 6
        // внутри мы ориентируемся на тот action, который приходит
        if (typeof action === 'string') {
        	// 7
            // если пришла строка, то в этом случае вызываем ориг. dispatch, в него передаем объект{}
            // который формируем руками, и говорим что type - этого объекта будет тот, который был сюда передан
            return oldDispatch({
                type: action
            })
        }
        // 8
        // а если вдруг будет не строка, то вернем ориг. dispatch c action
        return oldDispatch(action);
    }

    // 9
    // после того как подминили dispatch, нужно вернуть наш store
    return store;
}


// 9
// Далее этот enhencer, нам нужно применить. 
// Было
const store = createStore(combineReducers({ heroes, filters }), 
	window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__());


// Стало
const store = createStore(combineReducers({ heroes, filters }), enhancer);

// Тут главный момент это команда createStore, внутри ее уже есть механизм,
// котор. говорит что если мы внутрь передаем какою то ф-цию, то она яв-ся усилитемем нашего store
// Т.е. эта ф-ция будет запущена и она подменит оригинальный dispatch, и подставит тот функционал, 
// который мы написали

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверяем работу

useEffect(() => {
        // dispatch(heroesFetching());
        dispatch("HEROES_FETCHING");   // передаем строку
        request("http://localhost:3001/heroes")





// Мы работаем со всем store, но конкретно в данном случе будем менять только dispatch
// Нам не особо интересно менять работу самого stora и так будет почти всегда.
// И вот механизм, который работает так же, но меняет только ф-цию dispatch - наз-ся Middleware 
// (и он используется почти всегда, вместо того что бы писать все руками)


// 10
/// У нас осталась эта строка и ее необходимо добавить в наш createStore
// window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()

// сделать напрямую мы это не можем. Необходима композиция ф-ций (для их соединения).
//  В redux есть спец. ф-ция - compose
// импортируем сompose
import { createStore, combineReducers, compose } from 'redux';

// далее используем ее, что бы соединить несколько ф-ций в одну

// было
const store = createStore(combineReducers({ heroes, filters }), enhancer);

// Стало
const store = createStore(
    combineReducers({ heroes, filters }), 
    compose(
        enhancer,
        window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
    )
);



// ВАЖНО! Если бы у нас был еще одни  enhancer2, мы бы его поставили в compose на второе место, 
// после первого enhancer т.к. если бы мы получили в dispach строку, то была бы ошибка
//  т.к. второй enhancer2 не знает что с ней делать.
// Именно поэтому при подключении enhencer-ов и Mideleware нужно соблюдать правельный порадок работы.


//  Главное, что нужно понять. Раньше Redux принимал только объект:
dispatch({
    type: 'HEROES_FETCHING'
});

// Теперь благодаря твоему enhancer можно написать короче:
dispatch('HEROES_FETCHING');

// И enhancer самостоятельно преобразует строку в объект.
// Важное замечание: это учебный пример. В реальных Redux-приложениях подобное поведение обычно реализуют 
// через middleware. Например, Redux Toolkit предоставляет более современный способ настройки store.
  