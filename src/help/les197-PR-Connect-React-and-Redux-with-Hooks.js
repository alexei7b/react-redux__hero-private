========================================================================================
// Чуть теории:
========================================================================================
// Ранее  мы соединяли React-компонент с Redux через: connect
// connect брал данные из Redux и передавал их в Counter через props:
// Здесь connect выступал как связующее звено между Redux и React-компонентом Counter.
Redux state
    ↓
mapStateToProps
    ↓
props
    ↓
Counter


---------------------------------------------------------------------------
---------------------------------------------------------------------------
// Новый вариант — useSelector
// А во втором варианте мы делаем ту же связь через React Redux hooks:
// Здесь counter не приходит через props. useSelector сам обращается к Redux store:

Redux state
    ↓
useSelector()
    ↓
counter
    ↓
Counter


========================================================================================
========================================================================================


// Соединяем React и Redux при помощи хуков

// 1
// Переименум value в counter, т.к. такое название больше подходит 
// reducer.js
const initialState = { counter: 0 };
// и дальше по коду везде
counter: state.counter + 1



// 2
// Counter.js
// useSelector 
import { useSelector } from 'react-redux';



// Эта ф-ция очень похожа на mapStateToProps

const Counter = () => {

    // Используя хук - вытащим значение нашего counter
    const counter = useSelector(state => state.counter);
    return (
        <div className="jumbotron">
            <h1>{counter}</h1>
            /// Закоментируем кнопки что бы не давали ошибок
            // <button onClick={props.dec} className="btn btn-primary">DEC</button>
            // <button onClick={props.inc} className="btn btn-primary">INC</button>
            // <button onClick={props.rnd} className="btn btn-primary">RND</button>
        </div>
    )
}


export default Counter;


///////////////////////////
// Проверяем.  Доблжны увидеть 0 на странице (изначальное значение counter)

/// 3
// Для примера если нам нужно вернуть весь объект, то можно сделать такую запись
const counter = useSelector(state => state);   // вернет весь объект

// и дальше используем 
<h1>{counter.counter}</h1>

/// либо так, диструктуризируя его
const {counter} = useSelector(state => state);
<h1>{counter}</h1>

// 4
// Но пока оставим как было 
const counter = useSelector(state => state.counter);

//  Добавим действия, которые нам нужны для кнопок
// Для этого введем второй хук useDispatch - позволяет получить ф-цию dispatch из нашего store

import { useSelector, useDispatch } from 'react-redux';

const Counter = () => {

    const counter = useSelector(state => state.counter);
    const dispatch = useDispatch();


// 5
// импортируемые actionCreators импортируем не как один объект, а раскинем на отдельные переменные 
// (по факту это ф-ции)
// было
import * as actions from '../actions';

// стало
import {inc, dec, rnd} from '../actions';


// 6
// Далее мы помним что - единственный способ изменить значение в нашем state  - это использовать ф-цию dispatch с определенным action
// В итоге 

const dispatch = useDispatch();
return (
        <div className="jumbotron">
            <h1>{counter}</h1>
            <button onClick={() => dispatch(dec())} className="btn btn-primary">DEC</button>
            <button onClick={() => dispatch(inc())} className="btn btn-primary">INC</button>
            <button onClick={() => dispatch(rnd())} className="btn btn-primary">RND</button>
        </div>



/// было
export default connect(mapStateToProps, actions)(Counter);

// стало
export default Counter;
///////////////////////////
// Проверяем.


========================================================
Дальше теория
=======================================================-

/// У хуков могут быть проблемы с производительностью и оптимизацией, но важно понимать: сами хуки не являются проблемой. 
// Проблемы появляются из-за неправильного использования.
// 1. Лишние перерендеры из-за useState
// 2. useEffect может вызвать лишние запросы
// 3. useCallback и лишние создания функций
// 4. useMemo
// 5. useSelector в Redux


// чем отличается useSelector от useMapToProps?
// Хороший вопрос. Они решают одну и ту же задачу, но находятся в разных подходах к подключению React-компонента к Redux.
// Коротко:
// mapStateToProps → старый подход через connect
// useSelector → современный подход через хуки


// Главное отличие:
// mapStateToProps - получает данные извне.
const Counter = (props) => {

// То есть:

Redux
  |
connect
  |
props
  |
Component

// useSelector - Компонент сам обращается к Redux:
Redux
  |
useSelector
  |
Component

// Еще важное отличие — где находится логика
// connect:
const mapStateToProps = (state) => ({
    counter: state.value
});

// Вся логика выбора данных находится снаружи компонента.
// Компонент:

const Counter = ({counter}) => {
    return <h1>{counter}</h1>
}

/// Он вообще не знает про Redux.

// useSelector:
const Counter = () => {

    const counter = useSelector(
        state => state.value
    );

    return <h1>{counter}</h1>
}

/// Компонент знает, что он подключен к Redux.
------------------------------------------------------------------------------------------

Если связать с твоим курсом Петриченко:

connect
 |
 |-- mapStateToProps  ← получение данных
 |
 |-- mapDispatchToProps ← отправка action


hooks
 |
 |-- useSelector ← получение данных
 |
 |-- useDispatch ← отправка action


--------------------------------------------------------------

// Аналогия: Представь склад. Redux Store — это склад.

mapStateToProps

// Есть менеджер (Кладовщик):

Склад
 |
Менеджер - Кладовщик (connect)
 |
Коробка с нужными данными
 |
Работник (Component)

// Компонент получает только то, что ему принесли.

useSelector

// Работник сам идет на склад: Компонент сам идет на склад.

Склад
 |
Работник (Component)
 |
Берет нужные данные из Коробки


----------------------------------------------------------------------------

// 
// Теперь про кнопки (dispatch)
// Допустим Counter хочет увеличить число. Он не идет менять склад руками.
// Нельзя:

store.counter = store.counter + 1 ❌

// В Redux так нельзя. Он отправляет заявку. В аналогии:
// Counter

"Мне нужно увеличить счетчик"


        |
        |
        ▼


       ЗАЯВКА

{
 type: "INC"
}


        |
        |
        ▼


      РЕДУКТОР
     (reducer)


        |
        |
        ▼


       СКЛАД

counter: 6


// То есть: dispatch = отправить команду на склад.
// Например:

dispatch({
    type: "INC"
})

// Это как: "Склад, выполни операцию INC".
// А reducer — это инструкция для склада:

case "INC":
    return state + 1;

// То есть:
// "Если пришла команда INC — увеличь число".

// А где тут subscribe? Это система уведомлений.
// Например:

Склад изменился
        |
        |
        ▼

"Эй, все кто подписан,
данные обновились!"

// В старом Redux:

store.subscribe(update)

// Ты вручную говорил:
// "Когда склад изменится — обнови компонент".
// С connect и useSelector это уже делает библиотека.

// Полная схема Redux приложения

                 USER
                  |
                  |
               click
                  |
                  ▼

              dispatch()

                  |
                  ▼

              ACTION

        {
          type: "INC"
        }

                  |
                  ▼

              REDUCER

        "как изменить данные?"

                  |
                  ▼

              STORE

        {
          counter: 6
        }

                  |
                  ▼

          useSelector/connect

                  |
                  ▼

             COMPONENT

             <Counter/>


// Если коротко:

| Redux часть     | Аналогия                            |
| --------------- | ----------------------------------- |
| Store           | склад                               |
| State           | товары на складе                    |
| Reducer         | инструкция кладовщику               |
| Action          | заявка на изменение                 |
| Dispatch        | отправить заявку                    |
| connect         | кладовщик                           |
| mapStateToProps | список того, что кладовщик принесет |
| useSelector     | сотрудник сам идет на склад         |
| subscribe       | уведомление об изменениях           |


// Эта аналогия хорошо ложится именно на то, что показывает Петриченко: сначала он показывает "ручной склад"
//  через createStore, dispatch, subscribe,
//  потом добавляет connect, который автоматизирует работу с этим складом.



=============================================================
// Cуществует проблема, если написать так, то каждый вызов создаст новый объект:
const data = useSelector(state => ({ counter: state.value }));

// Даже если state.value не изменился, это будет новый объект в памяти, и сравнение === вернет false. 
// В результате компонент будет перерисовываться после каждого изменения Store.

// Поэтому либо выбирают примитивы:
const counter = useSelector(state => state.value);
// либо используют мемоизированные селекторы (например, с библиотекой Reselect), 
// если нужно возвращать объекты или массивы.

// Именно из-за этого поведения часто говорят: useSelector сравнивает не Store целиком,
//  а результат вашей функции-селектора с предыдущим результатом. Это ключевой момент его работы.