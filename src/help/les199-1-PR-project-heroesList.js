 const store = createStore(
   reducer, /* preloadedState, */
+  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()  // эту часть необходимо добавить в index.js
 



 https://github.com/yankovalenko94/JS_task_answers/tree/master/React_Redux_step_28

 // Далее F5 в браузере
// DevTools позволяет отслеживать и работать с хранилищем
// Слева действия. Справа изменения значений



// Скачиваем проект.  Через CMD 
  https://github.com/yankovalenko94/JS_task_answers/tree/master/React_Redux_step_28
//  Устанавливаем версии совместимые React 
// Устанавливаем npm i 


===============================================================================
// Решаем конфликт зависимостей.
// 1 - удалим node_moduels
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue

// 2 - удалим package-lock.json
Remove-Item package-lock.json

// 3 - установим зависимости
npm install --legacy-peer-deps

// Почему именно так?
// --legacy-peer-deps заставляет npm использовать старый алгоритм разрешения зависимостей 
// и игнорировать конфликты peer dependencies.

// 4
npm start

// 5 - Появлилась новая ошибка
// Cannot find module 'ajv/dist/compile/codegen'
// Это конфликт версий пакетов ajv и ajv-keywords. Такое иногда встречается в проектах на react-scripts 5.

// Установи совместимые версии AJV
npm install ajv@^8 ajv-keywords@^5 --save-dev --legacy-peer-deps

// 6
npm start


===============================================================================
===============================================================================

// 1. 
// В первую очередь нужно разобраться что у нас есть в проекте. 
// Идем в reducers  и видим. В initialState изначально определены 3 свойства (значения) состояния
const initialState = {
    heroes: [],
    heroesLoadingStatus: 'idle',
    filters: []
}

// Что происходит дальше?
// Когда Redux вызывает reducer впервые, он передаёт state как undefined.

// Поэтому срабатывает значение по умолчанию:
const reducer = (state = initialState, action) => {
// То есть вместо undefined используется initialState.

// Далее. Важный момент
// В твоём редьюсере пока обрабатываются только три действия:
// HEROES_FETCHING — меняет heroesLoadingStatus на 'loading'.
// HEROES_FETCHED — записывает полученных героев в heroes и возвращает статус 'idle'.
// HEROES_FETCHING_ERROR — меняет статус на 'error'.
// А filters пока остаётся без изменений.
// Итого: да, у нас есть три свойства начального состояния, и каждое из них отвечает за свою часть данных приложения.

// 2 
// Я бы рекомендовал двигаться в следующем порядке:
// App.js — главный компонент приложения. Посмотреть, какие компоненты подключаются и как устроена общая структура.
// Основные компоненты — например, список героев, карточка героя, фильтры.
<HeroesList/> - основной

// 3
--------------------------------------------------------------------------
// HeroesList.js
// 1. Сначала смотрим импорты
import { useHttp } from '../../hooks/http.hook';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { heroesFetching, heroesFetched, heroesFetchingError } from '../../actions';
import HeroesListItem from "../heroesListItem/HeroesListItem";
import Spinner from '../spinner/Spinner';

// Здесь сразу видим несколько важных вещей:
// useHttp — собственный хук для выполнения HTTP-запросов.
// useEffect — запускает побочный эффект при монтировании компонента.
// useSelector — получает данные из Redux store.
// useDispatch — позволяет отправлять actions в Redux.
// actions — функции, создающие объекты действий.
// HeroesListItem — компонент отдельного героя.
// Spinner — индикатор загрузки.

// 2. Смотрим получение данных из Redux
// Здесь мы достаём из общего Redux state два свойства из initialState:
const { heroes, heroesLoadingStatus } = useSelector(state => state);
// heroes — массив героев.
// heroesLoadingStatus — статус загрузки.

// 3. Далее видим dispatch
const dispatch = useDispatch();
const { request } = useHttp();
// Создаём функцию dispatch, через которую будем отправлять действия в Redux.
// И получаем функцию request из нашего HTTP-хука.

// 4. Самое интересное — useEffect
useEffect(() => {
    dispatch(heroesFetching());

    request("http://localhost:3001/heroes")
        .then(data => dispatch(heroesFetched(data)))
        .catch(() => dispatch(heroesFetchingError()))

}, []);
// Здесь происходит весь процесс загрузки героев.


// 5. И вот здесь ты видишь:
dispatch(heroesFetching());
dispatch(heroesFetched(data));
dispatch(heroesFetchingError());
// И понимаешь, что нужно перейти в actions, чтобы посмотреть, что именно возвращают эти функции.
// Именно так и нужно исследовать проект!
// Мы уже знаем, что reducer обрабатывает три соответствующих типа действий. 
//Теперь осталось посмотреть, как эти действия создаются.


// СХЕМА
ЗАГРУЗКА ГЕРОЕВ (HeroesList)
          |
          v
Компонент HeroesList монтируется
          |
          v
useEffect(() => {...}, [])
          |
          v
dispatch(heroesFetching())
          |
          v
ACTION: HEROES_FETCHING
          |
          v
REDUCER:
heroesLoadingStatus = 'loading'
          |
          v
request("http://localhost:3001/heroes")
          |
          v
     HTTP-ЗАПРОС
          |
     +----+----+
     |         |
     v         v
  УСПЕХ     ОШИБКА
     |         |
     v         v
heroesFetched  heroesFetchingError
   (data)          ()
     |              |
     v              v
ACTION:          ACTION:
HEROES_FETCHED   HEROES_FETCHING_ERROR
     |              |
     v              v
  REDUCER        REDUCER
     |              |
     v              v
heroes = data    status = 'error'
status = 'idle'       |
     |                v
     v             Показываем
Показываем        "Ошибка загрузки"
список героев

-----------------------------------------------------------------------------------------------------------
// 4
-----------------------------------------------------------------------------------------------------------
// Переходим в actions/index.js (или файл, откуда импортируются эти функции).

// 1. Функция ничего не принимает.  Возвращает объект с type. Сообщает Redux, что началась загрузка героев.
export const heroesFetching = () => {
    return {
        type: 'HEROES_FETCHING'
    }
}


// 2. Принимает аргумент heroes. Возвращает объект с type. Передаёт массив героев через payload.
// П-р: dispatch(heroesFetched(data)) 
// Если data содержит массив героев, то получим:  type: 'HEROES_FETCHED',
 // payload: data
export const heroesFetched = (heroes) => {
    return {
        type: 'HEROES_FETCHED',
        payload: heroes
    }
}

// 3. Ничего не принимает. Возвращает тип ошибки загрузки. Reducer меняет статус на 'error'.
export const heroesFetchingError = () => {
    return {
        type: 'HEROES_FETCHING_ERROR'
    }
}


// СХЕМА
             ACTION CREATORS
                   |
       +-----------+-----------+
       |           |           |
       v           v           v
heroesFetching  heroesFetched  heroesFetchingError
       |           |           |
       v           v           v
    { type }    { type,       { type }
                payload }
       |           |           |
       +-----------+-----------+
                   |
                   v
                DISPATCH
                   |
                   v
                 REDUCER
                   |
                   v
             ПРОВЕРКА ACTION.TYPE
                   |
       +-----------+-----------+
       |           |           |
       v           v           v
   FETCHING     FETCHED     FETCHING_ERROR
       |           |           |
       v           v           v
    loading     heroes=data    error
                status=idle


-----------------------------------------------------------------------------------------------------------
// 5
// 
// После изучения actions, мы понимаем что если данные пришли они передадутся в 
// HeroList.js
.then(data => dispatch(heroesFetched(data)))

// и ниже по коду видим
const renderHeroesList = (arr) => {
    if (arr.length === 0) {
        return <h5>Героев пока нет</h5>
    }

    return arr.map(({ id, ...props }) => {
        return <HeroesListItem
            key={id}
            {...props}
            onDelete={() => console.log('error')}
        />
    })
}

/// 1. Получаем массив героев
const elements = renderHeroesList(heroes);
// heroes мы ранее получили из Redux:
// const { heroes } = useSelector(state => state);

// 2. Проверяем, есть ли герои
if (arr.length === 0) {
    return <h5>Героев пока нет</h5>
}
/// Если массив пустой, показываем сообщение.

// 3. Перебираем массив
arr.map(({ id, ...props }) => { // Здесь происходит деструктуризация объекта.

// Например, есть герой:
{
    id: 1,
    name: 'Batman',
    description: 'Dark Knight',
    element: 'fire'
}

// После деструктуризации:
id = 1;

props = {
    name: 'Batman',
    description: 'Dark Knight',
    element: 'fire'
}

// 4. Создаём компонент для каждого героя
<HeroesListItem
    key={id}
    {...props}
    onDelete={() => console.log('error')}
/>

// В итоге каждый объект из массива heroes превращается в отдельный компонент HeroesListItem.

// Теперь можно переходить к HeroesListItem. и изучить его. Он довольно простой






-----------------------------------------------------------------------------------------------------------
=======================================================


===============================================================================
===============================================================================



// Задачи:

// 1
// HeroesList.js

// Задача для этого компонента:
// При клике на "крестик" идет удаление персонажа из общего состояния
// Усложненная задача:
// Удаление идет и с json файла при помощи метода DELETE



// HeroesAddForm.js

// Задача для этого компонента:
// Реализовать создание нового героя с введенными данными. Он должен попадать
// в общее состояние и отображаться в списке + фильтроваться
// Уникальный идентификатор персонажа можно сгенерировать через uiid
// Усложненная задача:
// Персонаж создается и в файле json при помощи метода POST
// Дополнительно:
// Элементы <option></option> желательно сформировать на базе
// данных из фильтров



// HeroesFilters.js
// Задача для этого компонента:
// Фильтры должны формироваться на основании загруженных данных
// Фильтры должны отображать только нужных героев при выборе
// Активный фильтр имеет класс active
// Изменять json-файл для удобства МОЖНО!
// Представьте, что вы попросили бэкенд-разработчика об этом


// Дополнительно. Сделать так что бы появление персонажей происходило с анимацией. TransitionGroup






// 1
// При клике на "крестик" идет удаление персонажа из общего состояния
// Для начала выведем ID при клике на "крестик"
// HeroesList.js
return arr.map(({ id, ...props }) => {
    return <HeroesListItem key={id} {...props} onDelete={() => console.log('delete')} />
})

// Далее передадим пропс в HeroesListItem.js  при клике на компонент

const HeroesListItem = ({ name, description, element, onDelete }) => {

  <button
          type="button"
          className="btn-close btn-close"
          aria-label="Close"
          onClick={onDelete}
        ></button>


// // HeroesList.js
return <HeroesListItem key={id} {...props} onDelete={() => console.log(id)} />

// HeroesList.js

 const onItemDelete = (id) => {
        console.log('Удаляем ', id)
    }


// передадим функцию в пропс
    return <HeroesListItem key={id} {...props} onDelete={() => onItemDelete(id)} />

// 2
// actions -> index.js
// Шаг 1. Создать action
export const heroDelete = (id) => ({
    type: 'HERO_DELETE',
    payload: id
});

// 3
// Шаг 2. Обработать action в reducer
// Логика будет примерно такой:

получили id
        ↓
берем state.heroes
        ↓
оставляем всех,
кроме героя с этим id
        ↓
возвращаем новый state

// 4
// Следующий шаг — научить reducer понимать этот action.
case 'HERO_DELETE':
      return {
          ...state,
          heroes: state.heroes.filter(hero => hero.id !== action.payload)
      }



// 5
// В HeroesList вызвать dispatch. Предварительно 
// У тебя уже есть
const dispatch = useDispatch();

// Нужно сделать функцию:
// При чем саму ф-цию лучше обернуть в useCallback т.к. мы ее будем передавать в качестве пропса

// useCallback — это хук React, который запоминает функцию между рендерами компонента, чтобы React не создавал её заново при каждом рендере.
// ВАЖНО - useCallback и вообще ВСЕ Hooks должны находиться до любых return, иначе будет ошибка
const onItemDelete = useCallback((id) => {
    dispatch(...);
})


// Проверяем, при клике в консоли видем ID персонажа

// Что именно отправить в dispatch — зависит от action, который ты создашь.
// импортируем heroDelete дополнительно к остальным
import { heroesFetching, heroesFetched, heroesFetchingError, heroDelete } from '../../actions';

// вызвать dispatch
 const onItemDelete = useCallback((id) => {
        // console.log('Удаляем ', id)
        dispatch(heroDelete(id))
    }


// Проверяем, на странице удалится персонаж

===============================================================================
// Вот более подробное описание создания такого поведения в reducers

case 'HERO_DELETE': {

    console.log('Пришел action:', action);

    const index = state.heroes.findIndex(
        hero => hero.id === action.payload
    );

    console.log('Индекс удаляемого героя:', index);

    const before = state.heroes.slice(0, index);

    console.log('Массив до элемента:', before);


    const after = state.heroes.slice(index + 1);

    console.log('Массив после элемента:', after);


    const newHeroes = [
        ...before,
        ...after
    ];

    console.log('Новый массив героев:', newHeroes);


    return {
        ...state,
        heroes: newHeroes
    };
}

===============================================================================

// 6

// Redux - чуть ругается из за того что ты подписываешься на все хранилище
const { heroes, heroesLoadingStatus } = useSelector(state => state);

// поэтому делаем так, подписываемся на конкретные свойства
const heroes = useSelector(state => state.heroes);
const heroesLoadingStatus = useSelector(state => state.heroesLoadingStatus);

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Давай разберем эту строку по шагам
// Пусть сейчас в store:

heroes = [
    { id: 1, name: 'Thor' },
    { id: 2, name: 'Hulk' },
    { id: 3, name: 'Iron Man' }
]

// Пользователь нажал крестик у Hulk. Вызывается:
 
dispatch(heroDelete(2));

Action:

{
    type: 'HERO_DELETE',
    payload: 2
}

// Reducer выполняет:

state.heroes.filter(hero => hero.id !== 2)

// Проверка идет по каждому герою:

Thor
1 !== 2
✔ оставить

Hulk
2 !== 2
✖ удалить

Iron Man
3 !== 2
✔ оставить

// Получается новый массив:

[
    { id: 1, name: 'Thor' },
    { id: 3, name: 'Iron Man' }
]

// Именно его Redux кладет в новое состояние.

// 💡 Кстати, видно, что ты уже начинаешь понимать поток данных в Redux. Единственное, что пока еще немного путает — откуда reducer берет данные.

// Запомни простое правило:

// из прошлого состояния → state
// из действия → action

// Reducer не знает ни про компоненты, ни про локальные переменные вроде heroes или id. 
// Всё, чем он располагает, — это только state и action. Это один из ключевых принципов Redux.
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// 6
// Усложненная задача: // Удаление идет и с json файла при помощи метода DELETE
// У нас есть файл heroes.json 

// Что нужно сделать. Перед тем как удалить героя из Redux, нужно удалить его с сервера. У тебя уже есть функция

const { request } = useHttp();

// Скорее всего request умеет принимать метод запроса.

// Получится такая цепочка:

Клик
    ↓
DELETE http://localhost:3001/heroes/5
    ↓
сервер удалил героя
    ↓
dispatch(heroDelete(5))
    ↓
Redux удалил героя
    ↓
React перерисовался


// было
 const onDelete = useCallback((id) => {
        // console.log('Удаляем ', id)
        dispatch(heroDelete(id))
    })

// Стало
const onDelete = useCallback((id) =>{
    request(
        `http://localhost:3001/heroes/${id}`,    
        'DELETE'
    )
    .then(() => dispatch(heroDelete(id)));
})

// Обрати внимание на порядок. Сначала

DELETE

// и только после успешного ответа

dispatch(heroDelete(id))

// Поэтому правильная последовательность:
Удалить на сервере
        ↓
если получилось
        ↓
обновить Redux


// Проверяем файл heroes.json

=========================================
// Вся ф-ция


const onDelete = useCallback((id) => {
        // Удаление персонажа по его id
        request(`http://localhost:3001/heroes/${id}`, "DELETE")
            .then(data => console.log(data, 'Deleted'))
            .then(() => dispatch(heroDeleted(id)))
            .catch(err => console.log(err));
        // eslint-disable-next-line  
    }, [request]);



// Все хуки React должны вызываться до условных return, которые могут завершить выполнение компонента.
// Запомни правило: хуки вызываем на верхнем уровне компонента, до любых условных возвратов. Не вызываем их внутри if, циклов и вложенных функций.