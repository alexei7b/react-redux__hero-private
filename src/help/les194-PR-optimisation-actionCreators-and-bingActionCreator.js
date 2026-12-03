// Разобъем наш код 192, на отдельные части 
// Создадим файлы: actions.js reducer.js


// actions.js  - Перенесем все action creators

export const inc = () => ({ type: 'INC' });
export const dec = () => ({ type: 'DEC' });
export const rnd = (value) => ({ type: 'RND', payload: value })


// reducer.js   - Перенесем ф-цию reducer вместе с initialState



const initialState = { value: 0 };

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "INC":
      return {
        ...state,
        value: state.value + 1
      };
    case "DEC":
      return {
        ...state,
        value: state.value - 1
      };
    case "RND":
      return {
        ...state,
        value: (state.value + 1) * action.payload
      };
    default:
      return state;
  }
}

export default reducer;

// index.js  - импортируем reducer и все actionCreators
import reducer from './reducer';
import { inc, dec, rnd } from './actions';



// 2
// Оптимизируем работу этой констукции  store.dispatch т.к. она везде повторяется (целых 3 раза), где у нас 
store.dispatch(inc());

// делаем деструктуризацию, а так же можно вытащить и subscribe, что бы избавиться от store и getState
const {dispatch, subscribe, getState} = store;
console.log(store) // dispatch, subscribe, getState - тут можно их увидеть

//3
// Можно еще оптимизировать эту часть кода
// было
document.getElementById('inc').addEventListener('click', () => {
  dispatch(inc());
})
document.getElementById('dec').addEventListener('click', () => {
  dispatch(dec());
})

document.getElementById('rnd').addEventListener('click', () => {
  const value = Math.floor(Math.random() * 10);
  dispatch(rnd(value));
})

// стало, вынесли в  отдельные функции incDispatch, decDispatch, rndDispatch
const incDispatch = () => dispatch(inc());
const decDispatch = () => dispatch(dec());
const rndDispatch = (value) => dispatch(rnd(value))

document.getElementById('inc').addEventListener('click', incDispatch)
document.getElementById('dec').addEventListener('click', decDispatch)

document.getElementById('rnd').addEventListener('click', () => {
  const value = Math.floor(Math.random() * 10);
  rndDispatch(value);
})

// В данном случае второй вариант немного чище. Почему? Потому что обработчик теперь имеет имя.
// Вместо

() => dispatch(inc())

// ты читаешь

incDispatch

// Сразу понятно, что делает эта функция.
// Есть еще один плюс. Теперь эту функцию можно переиспользовать.


// 4
// Но есть и минус: с возрастанием кол-ва action у нас и ф-ций actionCreator 
// (типа const incDispatch = () => dispatch(inc())), тоже станет больше

// Тут логических решением будет создать еще одну ф-цию, для создание таких вот ф-ций.
// Почему? Разберем 
// у нас в этих ф-циях везде есть dispatch, котор. везде повторяется. И есть creater (типа inc(), dec()), 
// который сюда передается. Поэтому можно создать ф-цию bindActionCreator,
// которая будет принимать 2-а агрумента (1- creater, 2 - dispatch ).

const bindActionCreator = (creator, dispatch) =>

// и эта ф-ция должна возвращать ф-цию, (ф-ции), которые будут уже диспатчить др. action
const bindActionCreator = (creator, dispatch) => () => {
  // проще говоря эта ф-ция будет возващать новую ф-цию в котор. будет что то происходить
}

// А происходить будет, то что диспатч, будет принимать в себя creator. Который вызывается. Почему ? Потому что creater - это у нас actionCreator,
// который должен вернуть там объект с каким то типом (п-р:  type: 'INC')

const bindActionCreator = (creator, dispatch) => () => {
  dispatch(creator());
}



// Ну и раз тут у нас возвращается ф-ция 
() => {
  dispatch(creator());
}
// которая подобна вот этой ф-ции  => dispatch(inc());  т.е. мы ее заменяем, но мы не должны забывать про агрументы, 
// которые могут приходить в эти ф-ции, как - value
// п-р:
const rndDispatch = (value) => dispatch(rnd(value))


// Поэтому используем rest оператор, скажем что у нас будут приходить какие то аргументы, котор. назову (...args)
(...args) => {
  dispatch(creator(...args));  // и мы их разворачиваем тут, когда запускаем actionCreator
}

// Итого 
const bindActionCreator = (creator, dispatch) => (...args) => {
  dispatch(creator(...args));
}


// 5
// Далее остается применить ф-цию bindActionCreator, для того чтобы все правильно сработало

// Было
const incDispatch = () => dispatch(inc());

// Стало
const incDispatch = bindActionCreator(inc, dispatch);  // передаем dispatch, который у нас выходит из store, вот тут const { dispatch, subscribe, getState } = store;

// Пояснение: 
// На выходе вместо bindActionCreator(inc, dispatch) - этой конструкции, мы получаем эту ф-цию
(...args) => {
  dispatch(creator(...args));
}
// которая автоматичекски диспатчит это действие, и при этом принимает еще какие то аргументы




// Весь код:
const store = createStore(reducer);

const { dispatch, subscribe, getState } = store;

const update = () => {
  document.getElementById('counter').textContent = getState().value;
}
subscribe(update);

const bindActionCreator = (creator, dispatch) => (...args) => {
  dispatch(creator(...args));
}

const incDispatch = bindActionCreator(inc, dispatch);
const decDispatch = bindActionCreator(dec, dispatch);
const rndDispatch = bindActionCreator(rnd, dispatch);

document.getElementById('inc').addEventListener('click', incDispatch)
document.getElementById('dec').addEventListener('click', decDispatch)

document.getElementById('rnd').addEventListener('click', () => {
  const value = Math.floor(Math.random() * 10);
  rndDispatch(value);
})

//////////////////////////////////////////////////////////
// Проверяем


============================================================================================================
============================================================================================================
============================================================================================================
// Пояснение GPT что произошло

// Что было раньше? У тебя было так:



const incDispatch = () => dispatch(inc());
const decDispatch = () => dispatch(dec());
const rndDispatch = (value) => dispatch(rnd(value));

// Если посмотреть внимательно, все три функции отличаются только одной строкой:

dispatch(inc());
dispatch(dec());
dispatch(rnd(value));

// Получается, ты каждый раз пишешь один и тот же шаблон:

dispatch(creator(...))

// Можно ли сделать универсальную функцию? Да.
// Именно это и делает bindActionCreator.

const bindActionCreator = (creator, dispatch) => (...args) => {
    dispatch(creator(...args));
}

// Сначала выглядит страшновато, но если раскрыть стрелочные функции, получится понятнее.

// Запишем обычными функциями
function bindActionCreator(creator, dispatch) {

    return function (...args) {
        dispatch(creator(...args));
    }

}

// Уже легче читать. Что принимает функция? Она принимает:
creator
// это или
inc или dec или rnd
// и 
dispatch

// Что возвращает?  Она возвращает новую функцию. Например

const incDispatch = bindActionCreator(inc, dispatch);

// Эквивалентно вот этому:

const incDispatch = () => {
    dispatch(inc());
}

// То есть bindActionCreator просто написал эту функцию за тебя.


// Теперь посмотрим на rnd. Было:

const rndDispatch = (value) => {
    dispatch(rnd(value));
}

// Стало:

const rndDispatch = bindActionCreator(rnd, dispatch);

// Когда ты вызываешь
rndDispatch(5);

// происходит следующее.
// Шаг 1
...args

// становится
args = [5]

// Шаг 2 Выполняется
creator(...args)

// То есть
rnd(...args)

// что превращается в
rnd(5)


// Шаг 3
// rnd(5) возвращает

{
    type: 'RND',
    payload: 5
}

// Шаг 4 Получаем

dispatch({
    type: 'RND',
    payload: 5
});

// Именно это ты раньше писал вручную. Зачем здесь ...args? Чтобы функция была универсальной.
// Например: Action creator без аргументов


const inc = () => ({
    type: 'INC'
});

Работает:

incDispatch();

args = [] // аrgs равно пустой массив


// Один аргумент
const rnd = (value) => ({
    type: 'RND',
    payload: value
});

// Работает:

rndDispatch(7);

args =  [7]


// Два аргумента. Представь

const addUser = (name, age) => ({
    type: 'ADD_USER',
    payload: {
        name,
        age
    }
});

// Тогда

const addUserDispatch =
    bindActionCreator(addUser, dispatch);

addUserDispatch('Alex', 25);

// args будет ['Alex', 25]
// И все тоже заработает.


============================================================================================================
============================================================================================================
============================================================================================================
// Самое интересное Функция, которую вы написали, уже существует в Redux. Она называется точно так же:
import { bindActionCreators } from 'redux';

// Ее реализация похожа по идее на вашу, только умеет работать сразу с несколькими action creators.
// Импортируем ее и применим. От нашей отличается тольк 's' в конце

import { createStore, bindActionCreators } from 'redux';

const incDispatch = bindActionCreators(inc, dispatch);
const decDispatch = bindActionCreators(dec, dispatch);
const rndDispatch = bindActionCreators(rnd, dispatch);


///////////////////////////
// Проверяем работу

// 6
// И что бы не повторять каждый раз вызов (как вверху 3 раза). Мы можем забиндеть сразу несколько ф-ций в виде объекта. 
// Внутри мы создаем ключи, значениями которых будут actionCreators

const {incDispatch, decDispatch, rndDispatch} = bindActionCreators({
  incDispatch : inc,
  decDispatch : dec,
  rndDispatch : rnd
}, dispatch);


///////////////////////////
// Проверяем работу


// 7
// Улучшаем дальше код
// Вместо такого импорта 
import { inc, dec, rnd } from './actions';

// Делаем так 
import * as actions from './actions';


// и теперь благодаря actions, мы получаем объект  ключами которого будут inc, dec, rnd
// было
const { incDispatch, decDispatch, rndDispatch } = bindActionCreators({
  incDispatch: inc,
  decDispatch: dec,
  rndDispatch: rnd
}, dispatch);

// стало
const { inc, dec, rnd } = bindActionCreators(actions, dispatch);

// и уже заменим в вызове, вместо incDispatch подставим inc

document.getElementById('inc').addEventListener('click', inc);
document.getElementById('dec').addEventListener('click', dec);
document.getElementById('rnd').addEventListener('click', () => {
  const value = Math.floor(Math.random() * 10) + 1;
  rnd(value);
})


============================================================================================================
============================================================================================================
============================================================================================================

// Пояснение GPT
// Что происходит внутри? Посмотри на объект:
{
    incDispatch: inc,
    decDispatch: dec,
    rndDispatch: rnd
}

// Это обычный объект. До вызова bindActionCreators он выглядит так:

{
    incDispatch: function inc,
    decDispatch: function dec,
    rndDispatch: function rnd
}

// Redux проходит по всем его свойствам и делает примерно следующее:

{
    incDispatch: (...args) => dispatch(inc(...args)),
    decDispatch: (...args) => dispatch(dec(...args)),
    rndDispatch: (...args) => dispatch(rnd(...args))
}

// То есть автоматически превращает обычные action creators в функции, которые уже вызывают dispatch.
// Если написать вручную То же самое выглядело бы так:



const actions = {
    incDispatch: (...args) => dispatch(inc(...args)),
    decDispatch: (...args) => dispatch(dec(...args)),
    rndDispatch: (...args) => dispatch(rnd(...args))
};

// После этого можно написать

actions.incDispatch();
actions.decDispatch();
actions.rndDispatch(5);

// Именно это и возвращает bindActionCreators.
// Почему потом работает деструктуризация? Потому что функция возвращает объект.
// То есть фактически происходит вот это:

const actions = bindActionCreators(
    {
        incDispatch: inc,
        decDispatch: dec,
        rndDispatch: rnd
    },
    dispatch
);

// После выполнения actions содержит

{
    incDispatch: function,
    decDispatch: function,
    rndDispatch: function
}

// Поэтому можно написать

const {
    incDispatch,
    decDispatch,
    rndDispatch
} = actions;
// Почему имена отличаются? Это тоже важно понять.
// Здесь

{
    incDispatch: inc
}

// слева incDispatch — имя свойства объекта.
// Справа inc — функция из файла actions.js.
// То есть ты говоришь: Создай свойство incDispatch, которое будет использовать функцию inc. Можно было назвать иначе:

{
    plus: inc,
    minus: dec,
    random: rnd
}

// И тогда получил бы

const { plus, minus, random } = bindActionCreators(...);

// Зачем вообще нужен bindActionCreators?
// Представь приложение с 30 действиями.
// Без него:

const addUserDispatch = bindActionCreator(addUser, dispatch);
const removeUserDispatch = bindActionCreator(removeUser, dispatch);
const updateUserDispatch = bindActionCreator(updateUser, dispatch);
...

// Тридцать строк. С ним:
const actions = bindActionCreators(
    {
        addUser,
        removeUser,
        updateUser,
        login,
        logout,
        fetchUsers,
        ...
    },
    dispatch
);

// Одна строка.