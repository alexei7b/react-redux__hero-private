========================================================================================


========================================================================================

// Cоздадим еще один файл Counter.js 
// Тут мы будем размещать наш компонент. (функциональный), который будет возвращать кусочек нашей верстки из index.html
// Вырежем и добавим изменения. Уберем ID и  class поменяем на className
// Counter.js 


const Counter = () => {
    return (
        <div class="jumbotron">
            <h1>0</h1>
            <button className="btn btn-primary">DEC</button>
            <button className="btn btn-primary">INC</button>
            <button className="btn btn-primary">RND</button>
        </div>
    )
}

export default Counter;


// 2
// Импортируем компонент в index.js
import Counter from './Counter';



//3
// Удалим функционал, который отвечал за работу с DOM API

// const update = () => {
//   document.getElementById('counter').textContent = store.getState().value;
// }

// и

// document.getElementById('inc').addEventListener('click', inc)
// document.getElementById('dec').addEventListener('click', dec)
// document.getElementById('rnd').addEventListener('click', () => {
//   const value = Math.floor(Math.random() * 10) + 1;
//   rnd(value);
// });


/// 4
// Пробрасываем пропсы в наш компонент. И вызовем их в нужных местах

const Counter = ({ сounter, inc, dec, rnd }) => {
    return (
        <div className="jumbotron">
            <h1>{counter}</h1>
            <button onClick={dec} className="btn btn-primary">DEC</button>
            <button onClick={inc} className="btn btn-primary">INC</button>
            <button onClick={rnd} className="btn btn-primary">RND</button>
        </div>
    )
}

export default Counter;



/// 5
// В index.js Можем этот компонент вызвать в ReactDOM, передавая ему пропсы, 

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Counter
      counter={getState().value}
      inc={inc}
      dec={dec}
      rnd={() => {
        const value = Math.floor(Math.random() * 10) + 1;
        rnd(value);
      }}
    />
  </React.StrictMode>
);








// 6
// Для примера - что это будет работать конструкцию ReactDOM подставим в ф-цию update
const root = ReactDOM.createRoot(document.getElementById('root'));
const update = () => {

  root.render(
    <React.StrictMode>
      <Counter
        counter={getState().value}
        inc={inc}
        dec={dec}
        rnd={() => {
          const value = Math.floor(Math.random() * 10) + 1;
          rnd(value);
        }}
      />
    </React.StrictMode>
  );
}

update();               /// Первоначальный вызов update
subscribe(update);     /// Каждый раз когда у нас меняется state у нас идет подписка. И вызвается ф-ция update, которая будет изменять наше приложение.
// Т.е. рендорить его заново, с новыми пропсами

///////////////////////////
// Проверяем работу. 


// Запомни
// getState() — получить текущее состояние Store.
// dispatch() — отправить Action в Store.
// subscribe() — подписаться на уведомления об отправке Action.
// unsubscribe() — отменить подписку.

============================================================================================================
============================================================================================================
============================================================================================================
/// Весь код

import React from 'react';
import ReactDOM from 'react-dom/client';
import { createStore, bindActionCreators } from 'redux';
import reducer from './reducer';
import * as actions from './actions';
import Counter from './Counter';

import App from './App';



const store = createStore(reducer);
const { dispatch, subscribe, getState } = store;
const { inc, dec, rnd } = bindActionCreators(actions, dispatch);


const root = ReactDOM.createRoot(document.getElementById('root'));
const update = () => {

  root.render(
    <React.StrictMode>
      <Counter
        counter={getState().value}
        inc={inc}
        dec={dec}
        rnd={() => {
          const value = Math.floor(Math.random() * 10) + 1;
          rnd(value);
        }}
      />
    </React.StrictMode>
  );
}
update();
subscribe(update);


///////////////////////////
// Проверяем работу. 

/// Тут у меня была ошибка из за того что установил redux рядом с папкой проекта, а нужно было внутри
// Полсе фикса, все стало отображаться


============================================================================================================
============================================================================================================
============================================================================================================

// 7
// Создадим папку components, туда поместим файлы App.js и Counter.js
// Исправим импорты


// 8
//  Работаем с App.js

import Counter from './Counter';

import './App.css';

const App = () => {
  return <Counter />
}

export default App;


// 9 
// Вызовем App в index.js  вместо Counter 

const root = ReactDOM.createRoot(document.getElementById('root'));
const update = () => {

  root.render(
    <React.StrictMode>
      {/* <Counter
        counter={getState().value}
        inc={inc}
        dec={dec}
        rnd={() => {
          const value = Math.floor(Math.random() * 10) + 1;
          rnd(value);
        }}
      /> */}
      <App />
    </React.StrictMode>
  );
}




///////////////////////////
// Проверяем. Получаем пустой счетчик, который не получает ни каких значений 
// и не получает ф-ций по изменению значений.



// 9
// Далее нам необходимо получить пропсы, которые передаются на этом этапе

const App = () => {
  return <Counter />
}

// Эту задачу можно было бы решить при помощи react Context т.к. там похож механиз действия.
// Но нам на помощь приходит react Redux, который внутри себя уже содержит этот контекст

// Обращаемся к библиотеке react-redux  - Provider
import { Provider } from 'react-redux';

<Provider>
    <App />
  </Provider>
</React.StrictMode>


//10
// Что бы дальше использовать глобальный store, вниз по иерархии компонентов, мы должны передать его как пропс в Provider. 

const store = createStore(reducer);

<Provider store={store}>
    <App />
  </Provider>
</React.StrictMode>


// 11
// Почистим код. Уберем:


const { dispatch, subscribe, getState } = store;
const { inc, dec, rnd } = bindActionCreators(actions, dispatch);

subscribe(update);   

// // Provider уже содержит такой ф-ционал, который отслеживает все изменения store, котор.
// происходит в нашем глобальном state. Если что то изменилось он автоматически сигнализирует 


// Так же уберем ф-цию update 


// Весь код
import React from 'react';
import { createStore } from 'redux';
import { Provider } from 'react-redux';
import reducer from './reducer';
import ReactDOM from 'react-dom/client';
import App from './components/App';

const store = createStore(reducer);


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>

    <Provider store={store}>
      <App />
    </Provider>

  </React.StrictMode>
);



///////////////////////////
// Пока в браузере ничего работать не будет.  (но ошибок нет)
// Кнопки будут в браузере
//  
//