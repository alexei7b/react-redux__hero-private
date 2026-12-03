




// Схема работы Employees app
                           App
          (главный компонент, хранит state)
 ┌──────────────────────────────────────────────────────┐
 │ state                                                │
 │                                                      │
 │ data      ← список сотрудников                       │
 │ term      ← строка поиска                            │
 │ filter    ← выбранный фильтр                         │
 └──────────────────────────────────────────────────────┘
                    │
     ┌──────────────┼───────────────────────────────┐
     │              │               │               │
     ▼              ▼               ▼               ▼

 AppInfo      SearchPanel      AppFilter     EmployeesList
(статистика)   (поиск)          (фильтр)      (список)

     ▲              ▲               ▲               ▲
     │              │               │               │
     │              │               │               │
     │        onUpdateSearch()      │        onDelete()
     │                              │        onToggleProp()
     │                       onFilterSelecte()
     │
     └───────────────────────────────────────────────────┐
                                                         │
                                                         ▼
                                                EmployeesAddForm
                                                   (добавление)

                                                   onAdd()








=========================================================================================================================================================================================
=========================================================================================================================================================================================
=========================================================================================================================================================================================
// ЧТО БЫ лучше понять теорию. Представим аналогию

=========================================================================================================================================================================================
┌──────────────────────────────┐
│            STORE             │
│          «комната»            │
│                              │
│   ┌──────────────────────┐   │
│   │       REDUCER        │   │
│   │   «человек»          │   │
│   │                      │   │
│   │ меняет состояние     │   │
│   └──────────────────────┘   │
│                              │
│   STATE                      │
│   heroes: [...]              │
│   filters: {...}             │
└──────────────────────────────┘

То есть:

store — наша «комната», где находится текущее состояние и механизмы работы с ним.
state — то, что хранится в комнате.
reducer — человек внутри, который по action решает, каким будет новый state.
dispatch — способ передать человеку просьбу (action).

В нашей аналогии:
Ты стоишь снаружи комнаты → передаёшь просьбу → она попадает внутрь → reducer смотрит на неё → возвращает новое состояние.
Сначала важно хорошо понять эту базовую конструкцию.


=========================================================================================================================================================================================
=========================================================================================================================================================================================
=========================================================================================================================================================================================




// 1 
// Создаем проект react
npx create-react-app my-redux

// 2
// Устанавливаем redux, Внутрь папки my-redux
npm i redux react-redux 

// Обязательно установим @reduxjs/toolkit, так как часть ф-цианала что будет ниже, уже не работает
npm install @reduxjs/toolkit




// Проверим в index.js
console.log('hello redux!');


// Создадим приложение счетчик для того что бы понять принципы работы Redux

// 3
// Создадим начальное состояние счетчика (в схеме это State)
const initialState = 0;


// 4
// Далее создаем reducer который посредством каких либо действий будет обновлять наш State
// Это ф-ция которая в себя принимает State и action (Action - это какое либо действие, 
// которое будет выполняться над этим State)
const reducer = (state, action) =>{
  return 0;   // изначально мы пока ничего не возврящаем
}


// 5
// Инициируем создание нашего глобального state т.е. это самый первый запуск, который мы будем осуществлять
// Он из себя представляет reducer, изначальное состояние initialState и action. action это самый обычный JS объект,
// который мы сюда будем передавать. Поля у этого объект могут быть самые разные,
// но одно поле должно быть всегда и это поле обязательно должно быть строкой. 
// Оно наз-ся (type : '') 
let state = reducer(initialState, {type : 'INC'})



// 6
// Теперь внутри reducer мы этот объект {type : 'INC'} должны обратотать

const reducer = (state, action) => {
// Создадим условие если action.type === 'INC', то увеличим state на 1
  if(action.type === 'INC'){
    return state + 1;
  }
  return 0;
}


// Проверим в консоли
console.log(state);

// 7
// Так же попробуем несколько раз вызвать reducer и проверить что будет в консоли. А будет 4
let state = reducer(initialState, { type: 'INC' });
state = reducer(state, { type: 'INC' });
state = reducer(state, { type: 'INC' });
state = reducer(state, { type: 'INC' });


// 8
// Улучшаем нашу модель. Action обычно бывает много поэтому вместо этой кострукции if(action.type === 'INC'){
// лучше использовать switch

//  было
const reducer = (state, action) => {
  if (action.type === 'INC') {
    return state + 1;
  }
  return 0;
}

// стало
const reducer = (state, action) => {
  switch (action.type){
    case "INC":
      return state + 1;
    default:
      return state;
  } 
}


// 9
// Так же стоит сразу в предусмотреть, что в качестве первого (изначального)  аргумента, мы можем получить undefined
// тогда воспользуемся параметром по умолчанию state = 0

// было 
const reducer = (state, action) => {

// стало
const reducer = (state = 0, action) => {

// и сразу проверим что это работает
// было 
let state = reducer(initialState, { type: "INC" });
// стало
let state = reducer(undefined, { type: 'INC' });



//////////////////////////////////////
// Смотрим в консоль
// все равно в консоли мы увидем - 4


// 10
// Подключим библ. Redux что бы создавать Redux Store
import {createStore} from 'redux';    

// То что мы создавали ранее можем закоментировать
// let state = reducer(undefined, { type: 'INC' });
// state = reducer(state, { type: 'INC' });
// state = reducer(state, { type: 'INC' });
// state = reducer(state, { type: 'INC' });

// 11
// Прописываем создание store. Вызываем ф-цию создания store, configureStore () и передаем в нее наш reducer
const store = createStore ({reducer});    //


// Это означает что у нас создается сущность store, которая включает в себя reducer.
// А он в свою очередь создать какой то state
// посмотрим изначальное состояние store (это 0), через встроенную ф-цию getState
console.log(store.getState());



// 12
// Далее мы хотим этот state изменить, как мы делали ранее без Redux, но уже с Redux.
// Это значит что мы должны обратиться к ф-ции dispatch и внутрь этой ф-ции мы помещаем наш action
store.dispatch({ type: 'INC' }); 

// вызовем эту ф-цию несколько раз и проверим в консоли, увидем - 2
store.dispatch({ type: 'INC' }); 
store.dispatch({ type: 'INC' }); 

// Store - это хранилище, State - состояние. 
// Можно создовать и несколько Store, но в реальных приложениях он как правило один.



// 13
// У Store есть метод subscribe. Он осуществляет подписку на какие либо изменения нашего State. 
// Проверим это

store.subscribe(() => {
  console.log(store.getState());
})

store.dispatch({ type: 'INC' });  // 1
store.dispatch({ type: 'INC' });  // 2


// Выведет в консоль: 1, а затем 2

// Вывод: Когда диспетчится какое либо действие, у нас срабатывает подписка и в консоль мы выводим 
// текущее состояние нашего Store

// Ф-ция reducer должна соблюдать принцип иммутабильности. 



// 14
// Создадим немного элемента интерфейса для взаимодействия
// public -> index.html
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet"
    integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
// стили bootstrap


<div class="jumbotron">

    <h1 id="counter">0</h1>
    <button id="dec" class="btn btn-primary">DEC</button>
    <button id="inc" class="btn btn-primary">INC</button>
    <button id="rnd" class="btn btn-primary">RND</button>
</div>
<div id="root"></div>



// 15
// Добавим еще одино действие, котор. будет уменьшать наш счетчик.

  const reducer = (state = 0, action) => {
  switch (action.type) {
    case "INC":
      return state + 1;
    case "DEC":
      return state - 1;   // тут
    default:
      return state;
  }
}


// 16 
// Получим элементы из DOM, навесим обработчик события клик, и внутри обработчика вызовем метод dispatch и увеличим наше состояние

document.getElementById('inc').addEventListener('click', () =>{
  store.dispatch({ type: 'INC' });
})

// 17
// Тоже самое для уменьшения 

document.getElementById('dec').addEventListener('click', () =>{
  store.dispatch({ type: 'DEC' });
})
=====================================================================================
// Весь код  и проверим в консоли (при нажатии на кнопки будет менятся счетчик)
=====================================================================================
// index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { createStore } from 'redux';

const reducer = (state = 0, action) => {
  switch (action.type) {
    case "INC":
      return state + 1;
    case "DEC":
      return state - 1;
    default:
      return state;
  }
}
const store = createStore(reducer);


store.subscribe(() => {
  console.log(store.getState());
})

document.getElementById('inc').addEventListener('click', () => {
  store.dispatch({ type: 'INC' })
})
document.getElementById('dec').addEventListener('click', () => {
  store.dispatch({ type: 'DEC' })
})



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);



=====================================================================================

// 18 
// Далее мы отслеживаем, когда что то изменяется внутри store, я буду подписываться на эти изменения 
// и уже что то изменять внутри интерфейса  (т.е. на странице)
// Для этого внутрь subscribe нам нужно передать ф-цию. Которую сейчас и создадим.
// Назовем ее update
const update = () =>{
  document.getElementById('counter').textContent = store.getState();
}

// Что происходит: внутрь элемента с ID=counter  помещаем текст, из нашего хранилища Store из его state store.getState();

// 19
// Передадим subscribe ф-цию update
store.subscribe(update);


// Тестим, смотрим на странице
================================================================================
// 20
// В html добавим еще одну кнопку при нажатии на которую будет генерироваться случайное число
<button id="rnd" class="btn btn-primary">RND</button>

// 21
// Меняем наш reducer т.к. когда мы вводим в наше приложение какое либо действие, впервую очередь,
//  его нужно описать внутри reducer т.к. мы будем вызывать какой то case,
// но если мы напишем так в switch, то будет грубая ошибка:

case "RND":
    return state * Math.floor(Math.random() * 10);

// 1 - state изначально (0) а это значит что * 0 всегда будет 0
// 2 - ф-ция в reducer должна быть чистой ф-цией, это значит что в ней не должно быть каких либо побочных эффектов,
//  в том числе и случайных чисел


// Поэтому эту часть Math.floor(Math.random() * 10);  вызовем прямо в обработчике событий
document.getElementById('rnd').addEventListener('click', () => {
  const value = Math.floor(Math.random() * 10);

    // И далее нам в dispatch нужно передать дополнительный параметр payload : value 
    store.dispatch({ type: 'RND', payload : value });
})

// 22
// И так как в reducer приходит action, мы можем использовать не только action.type, но и новое значение payload

const reducer = (state = 0, action) => {
  switch (action.type) {
    case "INC":
      return state + 1;
    case "DEC":
      return state - 1;
    case "RND":
      return (state + 1) * action.payload;   // тут добавил (state + 1) т.к. без него будет всегда 0
    default:
      return state;
  }
}


// 23
// У нас возникает проблема, каждый раз когда мы создаем какое либо действие (INC, DEC, RND и т.д.)
// мы прописываем вручную объект и передаем его внутрь dispatch 

// Пример
store.dispatch({ type: 'DEC' });

// Это не очень удобно если действий будет много, и они будут вызывать одни и те же действия.
// Поэтому обычно создают отдельную ф-цию которая будет возвращать этот объект { type: 'DEC' }

const dec = () =>{
  return{
    type : 'DEC'
  }
}

// можно более сокращенно
const dec = () => ({ type: 'DEC' })


// Такая ф-ция наз-ся action creater т.е. создатель наших action

document.getElementById('dec').addEventListener('click', () => {
  store.dispatch(dec());  // вызовем ее вместо объекта
})


// Делаем это для всех action
const inc = () => ({type: 'INC'});
const dec = () => ({ type: 'DEC' });
const rnd = (value) => ({type : 'RND', payload : value})   // тут передаем доп. параметр value, котор. приходит из Math.random()

document.getElementById('inc').addEventListener('click', () => {
  store.dispatch(inc());
})
document.getElementById('dec').addEventListener('click', () => {
  store.dispatch(dec());
})

document.getElementById('rnd').addEventListener('click', () => {
  const value = Math.floor(Math.random() * 10);
  store.dispatch(rnd(value));
})

------------------------------------------------------------------------------
Схема работы теперь выглядит так:
Кнопка
   │
   ▼
inc() / dec() / rnd(value)
   │
   ▼
возвращается объект action
   │
   ▼
store.dispatch(action)
   │
   ▼
reducer(state, action)
   │
   ▼
новый state

------------------------------------------------------------------------------
// 24
// Помним что работая с Store, State  мы должны соблюдать принцип имутабельности, в том числе и с reducer
// вместо 0 подставим наш initialState

// было
const reducer = (state = 0, action) => {

// стало
const reducer = (state = initialState, action) => {

// 25
// Вместо initialState = 0, Создадим объект
const initialState = {value : 0};


// 26
// И так как мы теперь работаем не с примитивом а с объектом, мы должны переписать функционал reducer

// было
const reducer = (state = 0, action) => {
  switch (action.type) {
    case "INC":
      return state + 1;


// стало

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "INC":
      return {
        ...state, 
       value: state.value + 1
      };


// ...state мы разворачиваем все что было до этого, 
// Создаем новое значение value куда подаем value нашего state увеличенное на 1
// весь reducer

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



// 27
// Теперь после того как у нас изменился объект в reducer, нужно сделать несколько изменений 
// Если оставить так 
// было
const update = () => {
  document.getElementById('counter').textContent = store.getState();
}

// На странице мы получим [object Object] - это текстовое представление нашего объекта, 
// поэтому нам нужно взять именно store.getState().value
// стало
const update = () => {
  document.getElementById('counter').textContent = store.getState().value;
}


======================================================================================================================
Остальное теория
======================================================================================================================
Redux — это библиотека для централизованного хранения состояния (state) приложения.

Ее основная идея — всё важное состояние хранится в одном месте (Store), 
а изменять его можно только по определенным правилам.
Зачем вообще нужен Redux? Представь приложение интернет-магазина.

Есть:

корзина;
авторизованный пользователь;
тема оформления;
список товаров.

Без Redux состояние может жить в разных компонентах:

App
├── Header
│     └── User
├── Products
│     └── ProductCard
└── Cart

Например, количество товаров в корзине нужно показать:

в Header;
в Cart;
в ProductCard.

Получается, приходится постоянно передавать данные через props:

App
 ↓
Header
 ↓
User

или

App
 ↓
Products
 ↓
ProductCard

Это называется prop drilling.

Redux решает эту проблему.
Как работает Redux
Есть три главные части.

1. Store

Это хранилище состояния.

Например:

{
    counter: 10,
    user: {
        name: 'Alex'
    },
    theme: 'dark'
}

Всё состояние приложения находится здесь.

2. Action

Action — это обычный объект, который описывает что произошло.

Например:

{
    type: 'INC'
}

или

{
    type: 'LOGIN'
}

или

{
    type: 'DELETE_TODO',
    id: 15
}

Action ничего не делает сам.

Он просто сообщает:

"Пользователь нажал кнопку."

3. Reducer

Reducer получает:

старое состояние;
action.

И возвращает новое состояние.

Например:

const reducer = (state, action) => {
    switch(action.type) {

        case 'INC':
            return {
                ...state,
                value: state.value + 1
            }

        default:
            return state;
    }
}

Редьюсер никогда не изменяет старый объект.
Он всегда создает новый.
Полный цикл

Допустим пользователь нажал кнопку "+".

Происходит:

Клик
      │
      ▼
dispatch({
    type: "INC"
})
      │
      ▼
Reducer
      │
      ▼
новый state
      │
      ▼
Store обновился
      │
      ▼
React перерисовал интерфейс
Почему нельзя написать
state.value++;

Потому что Redux требует неизменяемости (immutability).

Плохо:

state.value++;
return state;

Хорошо:

return {
    ...state,
    value: state.value + 1
}

Создается новый объект.

Зачем это нужно?

Redux всегда знает:

какое состояние было;
какое стало;
почему изменилось;
какое действие привело к изменению.

Из-за этого очень легко:

искать ошибки;
откатывать изменения;
использовать Redux DevTools;
тестировать код.
На примере твоего счетчика

Состояние:

{
    value: 0
}

Нажал INC:

dispatch({
    type: 'INC'
})

Редьюсер:

return {
    value: 1
}

Store:

{
    value: 1
}

Функция update() берет новое значение:

store.getState().value

и выводит его на экран.

Почему Redux раньше был очень популярен?

До появления React Hooks (useState, useReducer, useContext) управлять состоянием в больших приложениях было сложнее.
Redux давал единый, предсказуемый способ работы со state.

Сейчас Redux по-прежнему широко используется, но чаще в виде Redux Toolkit (RTK), который сильно упрощает работу:

меньше шаблонного кода;
проще создавать редьюсеры;
проще настраивать store;
встроена работа с асинхронными запросами.

Поэтому сегодня, если начинают новый проект с Redux, обычно используют именно Redux Toolkit, 
а не "чистый" Redux. Однако изучение классического Redux полезно: оно помогает понять базовые принципы — store, 
action, dispatch и reducer, на которых построен и Redux Toolkit.