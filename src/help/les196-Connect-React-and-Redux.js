========================================================================================
// Чуть теории:
========================================================================================
// Тут как раз важно понять разницу между Provider и connect. Они решают две разные задачи.
// 1. Зачем был Provider
<Provider store={store}>
    <App />
</Provider>

/// Provider говорит: «Всё React-дерево внутри меня получает доступ к этому Redux store».
// То есть:
Provider
   │
   ├── App
   │    └── Counter
   │
   └── другие компоненты

// Но Provider не передаёт value, name, inc, dec напрямую в props.
// Он просто делает store доступным внутри дерева. Можно представить его как:

                Redux store
                 │
                 ↓
             Provider
          ┌──────┴──────┐
          ↓             ↓
         App          другие
          ↓
       Counter


// 2. А зачем нужен connect
export default connect(
    mapStateToProps,
    mapDispatchToProps
)(Counter);

// уже говорит: «Возьми Redux store, достань из него нужные данные и функции и передай их в Counter как props».
// То есть connect — это мост между Redux и конкретным компонентом.

// 4. Поэтому вся архитектура будет выглядит так
                 Redux store
              { value: 5, name: "Alex" }
                       │
                       │
                    Provider
                       │
                       ↓
                      App
                       │
                       ↓
                 connect(...)
                  ↙          ↘
        mapStateToProps    mapDispatchToProps
              ↓                   ↓
        counter: 5          inc / dec / rnd
              ↘                   ↙
                    Counter

// И Counter получает:
{
    counter: 5,
    smtnName: "Alex",
    inc: ...,
    dec: ...,
    rnd: ...
}
========================================================================================
========================================================================================

// Есть два основных способа подключить React к Redux:

// через connect() — старый классический способ.
// через Hooks (useSelector, useDispatch) — современный способ, который сейчас используется чаще.

// Оба работают через библиотеку react-redux.


// Способ №1 — connect()

// Это был основной способ до появления хуков. Был компонент


// 1
// Имопортируем connect в Counter.js
import { connect } from 'react-redux';

// connect — это функция высшего порядка (Higher-Order Component, HOC) из библиотеки react-redux,
//  которая подключает React-компонент к Redux Store.

// 2
// Оборачиваем наш Сounter , через connect
// "Подключи компонент Counter к Redux и экспортируй получившийся компонент." То есть создается новый компонент, 
// который внутри рендерит Counter.
// Др. словами: connect() - будет запущен, выполнит какой то фунукционал т.к.  это HOC (преобразует данные),
// после этого данный функционал будет применен к этому компоненту (Counter)

export default connect()(Counter);

// Как итог всей конструкции, мы получим др. компонент, котор. будет обернут в дополнительный функционал, 
// котор. мы ему дадим. 

// Концепция: Функция connect(), принимает в себя несколько функций, которые будут настраивать наш компонент.
// Это: 1 - mapStateToProps, 2 - mapDispatchToProps

// mapStateToProps — передаёт State → Props.
// mapDispatchToProps — передаёт Dispatch/Actions → Props.

// 3
// Это одна из ключевых концепций connect. Если поймешь mapStateToProps, то станет понятно, 
// как connect передает данные из Redux в компонент
// Что такое mapStateToProps?

// Само название можно разбить на части:
// map — преобразовать
// State — Redux state
// To Props — в props

// То есть буквально: "Преобразовать state из Redux в props компонента."
// mapStateToProps - 

// Counter.js
// Нам нужен именно counter, только счетчик
// тут state - это наш глобальный state, который лежит в нашем store:  const initialState = {value:  0};
const mapStateToProps = (state) => {
    return {
        counter: state.value
    }
}



// 4
// Можно прочитать так:
// "Подключи компонент Counter к Redux Store, используя функцию mapStateToProps, и экспортируй получившийся компонент."

// Др. словами: Когда connect будет запускаться, она запустит mapStateToProps - эта ф-ция вернет объект, 
// с тем что нам нужно {counter: state.value}
// и этот объект пойдет на формирование пропсов,  в нашем компоненте, который привязан тут (Counter) в конце

export default connect(mapStateToProps)(Counter);

////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверяем.     меняем значение value, оно должно отображаться на странице
// Была ошибка из за того что не было  react-redux
npm install react-redux

// 5
// Что бы лучше понимать как работает эта связка. Попробуем в State добавить еще значение name (reducer.js)
const initialState = { value: 0, name : 'Alexei' };

// Вытащим его в mapStateToProps, как smthName
const mapStateToProps = (state) => {
    return {
        counter: state.value,
        smthName: state.name
    }
}


// И передадим это в компонент в качестве пропса
const Counter = (props) => {
    console.log(props);
    return (
        <div className="jumbotron">
            <h1>{props.counter}</h1>
            <h2>{props.smthName}</h2>



// mapStateToProps - должна быть чистой, синхронной ф-цией

///////////////////////////
// Проверяем. 

// 6
// mapDispatchToProps — это функция, внутри которой ты определяешь функции, вызывающие dispatch. 
// По сути, ты создаёшь action creators, которые затем передаются в компонент через props.
// Нам нужно создать ф-ции (inc, dec, rnd)
// mapDispatchToProps, тоже возвращает объект, 
// котор. в итоге тоже конвертируется в proops для нашего компонента

const mapDispatchToProps = (dispatch) => {
    return {
        inc: () => dispatch({ type: 'INC' }),
        dec: () => dispatch({ type: 'DEC' }),
        rnd: () => {
            const value = Math.floor(Math.random() * 10);
            dispatch({
                type: 'RND',
                payload: value
            });
        }
    }
}

// 7
// Функцию mapDispatchToProps, нужно передать 2 аргументом в connect

export default connect(mapStateToProps, mapDispatchToProps)(Counter);

/// Это развернутый вариант - mapDispatchToProps (далее будет использоваться сокращенный) т.к. мы уже знаем что такое action creators

///////////////////////////
// Проверяем. 


// 8
// Можно упростить запись inc: () => dispatch({ type: 'INC' }),
// Передать action Creaters
import {inc, dec, rnd} from '../actions'


const mapDispatchToProps = (dispatch) => {
    return {
        inc: () => dispatch(inc()),
        dec: () => dispatch(dec()),
        rnd: () => {
            const value = Math.floor(Math.random() * 10);
            dispatch(rnd(value));
        },
    }
}
export default connect(mapStateToProps, mapDispatchToProps)(Counter);

/////////////////////////////////////////////////////////////////////////////////
// Проверяем. Функционал дожен работать  


// 9
// Еще упращаем и  делаем через bindActionCreators
// Counter.js
import * as actions from '../actions';
import { bindActionCreators } from 'redux';

// теперь остается использовать эту ф-цию, что бы каждый ActionCreator обернуть в dispatch автоматически
// и можно сократить до:

const mapDispatchToProps = (dispatch) => {
    const {inc, dec, rnd} = bindActionCreators(actions, dispatch);
    return {
        inc : inc,
        dec : dec,
        rnd : 

// и еще проще 

const mapDispatchToProps = (dispatch) => {
    const { inc, dec, rnd } = bindActionCreators(actions, dispatch);
    return {
        inc,
        dec,
        rnd: () => {
            const value = Math.floor(Math.random() * 10);
            rnd(value);
        },
    }
}


///////////////////////////
// Проверяем. 


// 10
// Формирование случайного значения rnd лучше поместить в ф-цию actionCreater 
// actions.js
export const inc = () => ({ type: 'INC' });
export const dec = () => ({ type: 'DEC' });
export const rnd = () => ({ type: 'RND', payload: Math.floor(Math.random() * 10) })

// Counter.js
const mapDispatchToProps = (dispatch) => {
    const { inc, dec, rnd } = bindActionCreators(actions, dispatch);
    return {
        inc,
        dec,
        rnd
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Counter);

///////////////////////////
// Проверяем. 








// 11
// Дальше: Когда ф-ция mapDispatchToProps запускается, она создает такой объект { inc, dec, rnd } 
// при помощи bindActionCreators
// и дальше мы по сути этот объект и возвращаем. Поэтому лучше сделать сразу, вместо 
// Было 
const { inc, dec, rnd } = bindActionCreators(actions, dispatch);
    return {
        inc,
        dec,
        rnd
    }

// Стало
// Это полностью аналогичный вариант.
const mapDispatchToProps = (dispatch) => {
    return bindActionCreators(actions, dispatch);
}

export default connect(mapStateToProps, mapDispatchToProps)(Counter);

// Разница только в том, что теперь ты возвращаешь весь объект action creators, 
// а не выбираешь отдельные функции через деструктуризацию.
// И все эти функции автоматически попадут в props.

// Он вернет нам объект, со всеми привязанными actionCreators  к dispatch ( )
///////////////////////////
// Проверяем. 

// Так же, про connect(),  нужно значть что,  один из самых частых случаев котор. будет встречатся - это то,
// что у ф-ции  в кач-ве второго параметра, передается объект с action криэйторами.
//  И в таком случае connect() обернет все actionCreaters котор. приходят в кач-ве объекта - в ф-цию dispatch
//  и сделает это автоматически
// было 
const mapDispatchToProps = (dispatch) => {
    return bindActionCreators(actions, dispatch);

}

export default connect(mapStateToProps, mapDispatchToProps)(Counter);

// Стало  
// mapDispatchToProps - вообще не создается.  Если в ней нет каких либо доп. данных или параметров. Убираем ее.
// import { bindActionCreators } from 'redux';  // убираем
export default connect(mapStateToProps, actions)(Counter);


///////////////////////////
// Проверяем.  (Это финальный вариант, для функционального компонента)



// connect - еще имеет 3 и 4 параметры.

// 12
// Мы все это далали когда наш Counter, был функциональным компонентом. 
// Переделаем  Counter в классовый компонент. Все так же работает
class Counter extends Component {

    render() {
        const { counter, inc, dec, rnd } = this.props;
        console.log(this.props);
        return (
            <div className="jumbotron">
                <h1>{counter}</h1>
                <button onClick={dec} className="btn btn-primary">DEC</button>
                <button onClick={inc} className="btn btn-primary">INC</button>
                <button onClick={rnd} className="btn btn-primary">RND</button>
            </div>
        )
    }
}