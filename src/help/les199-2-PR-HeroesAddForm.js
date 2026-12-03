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




// Отлично. Это уже задача посложнее, потому что здесь объединяются сразу несколько вещей:
// управляемые компоненты (controlled components), локальный state формы, отправка POST-запроса, Redux.
// Давай разберем архитектуру, прежде чем писать код. Что должно происходить

Пользователь вводит имя
            │
            ▼
      local state формы
            │
Пользователь вводит описание
            │
            ▼
      local state формы
            │
Пользователь выбирает элемент
            │
            ▼
      local state формы
            │
      Нажимает "Создать"
            │
            ▼
     POST /heroes
            │
            ▼
сервер возвращает нового героя
            │
            ▼
dispatch(heroCreated(hero))
            │
            ▼
Redux Store обновляется
            │
            ▼
HeroesList автоматически перерисовывается

// Почему здесь нужен локальный state?

// Имя:
// S
// Sp
// Spi
// Spid
// Spider
// нет смысла каждую букву хранить в Redux.
// Redux предназначен для общего состояния приложения, а не для временных данных формы.


Redux
┌──────────────────────────────┐
│ heroes                       │
│ filters                      │
│ loading                      │
└──────────────────────────────┘

HeroesAddForm
┌──────────────────────────────┐
│ name                         │
│ description                  │
│ element                      │
└──────────────────────────────┘


// 1
// Первое, что нужно сделать Импортировать useState:
import { useState } from 'react';

// Затем сразу после объявления компонента
const [heroName, setHeroName] = useState('');
const [heroDescription, setHeroDescription] = useState('');
const [heroElement, setHeroElement] = useState('');


// 2
// После этого нужно связать input с состоянием.
// Например, для имени заменить 
// было
<input
    required
    type="text"
    name="name"
/>

// стало
<input
    required
    type="text"
    name="name"
    value={heroName}
    onChange={(e) => setHeroName(e.target.value)}
/>

// Теперь происходит следующее:
Пользователь нажал "S"
          │
          ▼
onChange
          │
          ▼
setName("S")
          │
          ▼
name = "S"
          │
          ▼
<input value={name}>
// То есть React становится единственным источником истины, а не сам <input>.

/// Проверим это в браузере, значения должны появлятся в Components



// 3
// Теперь нужно обработать отправку формы. Добавь функцию. Прямо под useState:

const onSubmitHandler = (e) => {
    e.preventDefault();

    console.log(heroName);
    console.log(heroDescription);
    console.log(heroElement);
}

// Привязываем ее к форме
<form className="border p-4 shadow-lg rounded" onSubmit={onSubmitHandler}>


// 4
// Создать объект нового героя.   const newHero 
 const onSubmitHandler = (e) => {
        e.preventDefault();

        console.log(heroName);
        console.log(heroDescription);
        console.log(heroElement);

        const newHero = {
            id: null,
            name: heroName,
            description: heroDescription,
            element: heroElement
        }

        console.log(newHero);  // проверим в консоли

    }

// 5
// установить библиотеку uuid (если она еще не установлена);
npm install uuid  // она уже была установлена

// После этого импортируй функцию генерации UUID в компонент:
import { v4 as uuidv4 } from "uuid";

// Теперь при создании нового героя можно использовать ее:
const newHero = {
            id: uuidv4(),
            name: heroName,
            description: heroDescription,
            element: heroElement
        }




// 6
// Что бы отправить данные на сервер, нужно импортировать наш кастомный хук http.hook 
import {useHttp} from '../../hooks/http.hook';

// и затем обратиться к его ф-ции request
const { request } = useHttp();





// 7
// Отправляем данные на сервер в формате JSON
// ТОЛЬКО если запрос успешен - отправляем персонажа в store
request("http://localhost:3001/heroes", "POST", JSON.stringify(newHero))
.then(res => console.log(res, 'Отправка успешна'))
    .catch(err => console.log(err));

// Очищаем форму после отправки
setHeroName('');
setHeroDescr('');
setHeroElement('');


////////////////////////////////////////////////////////////////////////////////////////////////////////////
//// тестим, новый герой должен появиться в DB и на странице после F5
// То есть:
HeroesAddForm
      ↓
POST /heroes
      ↓
json-server
      ↓
db.json изменился

// И для этого Redux вообще не нужен. json-server, он сам записывает POST в db.json.
// Можно проверить экспериментом
// Если HeroesList уже был загружен, то новый герой не должен появиться в списке, потому что Redux не изменился.
// Сделай POST нового героя.
// После POST не перезагружай страницу.
// Если HeroesList уже был загружен, то новый герой не должен появиться в списке, потому что Redux не изменился.
// А теперь обнови страницу.
// Произойдёт новый: в HeroesList.js
GET /heroes            
// и новый герой появится, потому что он уже находится в db.json.

////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Из за такой конструкции, мы создали персонажа, без redux
request("http://localhost:3001/heroes", "POST", JSON.stringify(newHero))

// А сейчас, главная задача, понять как работает Redux, поэтому можно оставить пока так 
request("http://localhost:3001/heroes")

// Но это не обязательно
////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Значит возникает новая задача:
//  После успешного POST нужно сказать Redux: "У нас появился новый герой." Мне нужно изменить Redux.
//  Что используется для изменения Redux? useDispatch()

// 8
// Импортируем useDispatch из react-redux
import { useDispatch } from 'react-redux';

// 9
// Вытаскиваем dispatch из useDispatch
const dispatch = useDispatch();



// 10
//  Как сообщить Redux, что появился новый герой? Вспоминаем, как загружаются герои. У тебя уже есть actions:

export const heroesFetching = () => ({
    type: 'HEROES_FETCHING'
});

export const heroesFetched = (heroes) => ({
    type: 'HEROES_FETCHED',
    payload: heroes
});

// Замечаешь закономерность? Для каждого события есть свой action. Когда началась загрузка:
dispatch(heroesFetching())
// Когда загрузка закончилась:
dispatch(heroesFetched(data))

// Теперь появилась новое событие. Не загрузка. Создан новый герой. Значит логично создать новый action.

// 11
// Добавим actionCreator под названием heroCreated в папку actions  
export const heroCreated = (hero) => {
    return {
        type: 'HERO_CREATED',
        payload: hero
    }
}


---------------------------------------------------------------------------------------------------------------------------------------
---------------------------------------------------------------------------------------------------------------------------------------
// Пояснение

Правильно action creator должен принять героя как аргумент:

export const heroCreated = (hero) => {
    return {
        type: 'HERO_CREATED',
        payload: hero
    }
}

Теперь hero — это параметр функции.

Когда ты вызываешь:

dispatch(heroCreated(newHero));

происходит следующее:

1. Есть объект нового героя
const newHero = {
    id: 4,
    name: "Супергерой",
    description: "Очень сильный",
    element: "earth"
};
2. Вызывается action creator
heroCreated(newHero)

Теперь внутри функции:

hero = newHero

То есть:

payload: hero

становится:

payload: {
    id: 4,
    name: "Супергерой",
    description: "Очень сильный",
    element: "earth"
}
3. Функция возвращает action

Получается объект:

{
    type: "HERO_CREATED",
    payload: {
        id: 4,
        name: "Супергерой",
        description: "Очень сильный",
        element: "earth"
    }
}
4. dispatch отправляет его в reducer

Например:

const heroesReducer = (state, action) => {

    switch(action.type) {

        case 'HERO_CREATED':
            return {
                ...state,
                heroes: [
                    ...state.heroes,
                    action.payload
                ]
            }

        default:
            return state;
    }
}

Вот здесь:

action.payload

— это тот самый герой.

То есть Redux говорит:

"Пришел action типа HERO_CREATED. Возьми данные из payload и добавь их в массив heroes."

// Если посмотреть на цепочку целиком, то пока она выглядит так:

Пользователь нажал "Создать"
        ↓
Создали newHero
        ↓
POST в db.json
        ↓
Нужно обновить Redux
        ↓
dispatch(...)
        ↓
Какое действие?
        ↓
heroCreated(newHero)
        ↓
Reducer

---------------------------------------------------------------------------------------------------------------------------------------
---------------------------------------------------------------------------------------------------------------------------------------

// 12
// Научить reducer добавлять героя
// Теперь этот actionCreator (HERO_CREATED) нужно обработать в reducer, что бы добавить нового героя

case 'HERO_CREATED':
            return {
                ...state,
                heroes: [...state.heroes, action.payload]
            }

// Последовательность будет такой:

dispatch
      │
      ▼
heroCreated(newHero)
      │
      ▼
{
  type: "HERO_CREATED",
  payload: newHero
}
      │
      ▼
Reducer
      │
      ▼
heroes: [...state.heroes, newHero]
      │
      ▼
Redux Store обновился
      │
      ▼
HeroesList автоматически перерисовался


// 13
// Импортируем ф-цию акшинкриатор - heroCreated  из actions
import { heroCreated } from '../../actions';



// 14
// Добавим еще эти две строки  для обработки промиса в request
request("http://localhost:3001/heroes", "POST", JSON.stringify(newHero))
// .then(dispatch(heroCreated(newHero)))   - так не правильно,  Потому что эта запись сразу вызывает: dispatch(heroCreated(newHero)) не дожидаясь выполнения запроса.
// А then ожидает функцию, а не результат её выполнения.
.then(res => {
    console.log(res, 'Отправка успешна');
    dispatch(heroCreated(newHero));
})
.catch(err => console.log(err));

// было
request("http://localhost:3001/heroes", "POST", JSON.stringify(newHero))
      .then(res => console.log(res, 'Отправка успешна'))

// стало
request("http://localhost:3001/heroes", "POST", JSON.stringify(newHero))
      .then(res => console.log(res, 'Отправка успешна'))
      .then(() => dispatch(heroCreated(newHero)))
      .catch(err => console.log(err));


////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверяем в браузере. Добавляем нового героя, он должен появится сразу
// Теперь должно происходить следующее:
Нажали "Создать"
        │
        ▼
Создался newHero
        │
        ▼
POST /heroes
        │
        ▼
db.json обновился
        │
        ▼
dispatch(heroCreated(newHero))
        │
        ▼
Redux обновился
        │
        ▼
HeroesList сразу перерисовался




// 15
 // Усложненная задача:   
// Персонаж создается и в файле json при помощи метода POST
request("http://localhost:3001/heroes", "POST", JSON.stringify(newHero))

// POST  говорит серверу: "Я хочу создать новую запись."
// HTTP-методы обычно используются так:
| Метод     | Назначение           |
| --------- | -------------------- |
| GET       | получить данные      |
| POST      | создать новые данные |
| PUT/PATCH | изменить данные      |
| DELETE    | удалить данные       |

// То есть: POST /heroes означает: "Добавь нового героя в коллекцию heroes."



////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 15
// Дополнительно:   задача уже не про создание героя, а про фильтры.
// Элементы <option></option> желательно сформировать на базе
// данных из фильтров
// Эта часть задания означает: не писать <option> вручную, а создать их автоматически из массива filters,
// который у тебя уже есть в состоянии.


======================================================================================================

// Откуда вообще возьмутся фильтры? Это первый вопрос, который задает себе разработчик.
// Шаг 1. Смотрим, где находятся фильтры. Открываем db.json.
// 
state.filters  
// Фильтры уже существуют где-то в приложении. Шаг 2. Проверяем Redux store Смотрим reducer:
const initialState = {
    heroes: [],
    heroesLoadingStatus: 'idle',
    filters: []
}

// Видим: filters: [] Ага, фильтры должны храниться в Redux.


// Какая цель?
// Вместо этого:
<option value="fire">Огонь</option>
<option value="water">Вода</option>
<option value="wind">Ветер</option>
<option value="earth">Земля</option>

// мы хотим получить:

filters
   ↓
map()
   ↓
<option>...</option>

/// Но чтобы сделать map, сначала filters должны попасть в Redux.
// Шаг 1. Есть ли filters в Redux?
const filters = useSelector(state => state.filters);

console.log(filters);

// И увидели:
[]

// Вывод: проблема не в компоненте HeroesAddForm.
// Компонент работает правильно — он честно берет filters из Redux. Просто в Redux пока пусто.

// Шаг 2. Почему в Redux пусто? Мы посмотрели reducer и увидели:

const initialState = {
    heroes: [],
    heroesLoadingStatus: 'idle',
    filters: []
}

// Но нигде нет:
case 'FILTERS_FETCHED'
// Значит никто никогда не записывает данные в filters. 
// Вывод: нужно научить Redux сохранять фильтры.


======================================================================================================


// 15
// 
// ✅ Создать action - filtersFetched.


export const filtersFetched = (filters) => {
      console.log('send new filter to action');
    return {
        type: 'FILTERS_FETCHED',
        payload: filters
    }
}

////////// Можно тут консолить через useEffect ////////// ////////// ////////// 
 useEffect(() => {
        request("http://localhost:3001/filters")
            .then(res => {
                console.log('получили данные');
                dispatch(filtersFetched(res));

            })
    }, [])

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// 


// 16
// Теперь нам нужно научить reducer понимать новый action.
// Обрабатываем action - filtersFetched в reducer

case 'FILTERS_FETCHED':
            return {
                ...state,
                filters: action.payload
            }

======================================================================================================
Сейчас твоя цепочка выглядит так:

heroes.json
     |
     |  ❌ пока нет запроса
     |
FILTERS_FETCHED
     |
     |  ❌ пока нет dispatch
     |
reducer
     |
     |  ✅ готов
     |
state.filters
     |
     |  ❌ пока пусто
     |
useSelector
======================================================================================================

// 17
// Шаг 3. Сделать запрос к /filters   

import { filtersFetched } from "../../actions";
import { useEffect } from "react";

// проверяем, что пришли фильтры. 

useEffect(() => {
        request("http://localhost:3001/filters")
            .then(data => {
                console.log('Фильтры пришли:', data);
                dispatch(filtersFetched(data));
            })
    }, []);


// Теперь если проверить console.log(filters) данные отобразаться   
// (5) ['all', 'fire', 'water', 'wind', 'earth']

// Так же нужно проверить в приложении Redux -> state -> filters что бы были заполнены
======================================================================================================
Теперь цепочка станет такой:
heroes.json

[
 "all",
 "fire",
 "water",
 "wind",
 "earth"
]

        ↓
request('/filters')
        ↓
data
        ↓
dispatch(filtersFetched(data))

        ↓

{
 type: "FILTERS_FETCHED",
 payload: [...]
}
        ↓
reducer
        ↓

state.filters = [...]

----------------------------
Отлично. Значит самая сложная часть уже работает:

json-server
      ↓
request('/filters')
      ↓
dispatch(filtersFetched(data))
      ↓
reducer
      ↓
state.filters
      ↓
useSelector

======================================================================================================


// 18
// Убираем ручные option
<option>Я владею элементом...</option>
<option value="fire">Огонь</option>
<option value="water">Вода</option>
<option value="wind">Ветер</option>
<option value="earth">Земля</option>

/// Делаем map

{
    filters.map(filter => {
        return (
            <option key={filter} value={filter}>
                {filter}
            </option>
        )
    })
}


/// СЕЙЧАС ЭТО СРАБОТАЕТ. Но нужно сделать более расширинную версию. Для этого далее:




// 19
// Меняем нашу базу данных heroes.json,  это первое, что я бы изменил
// было
"filters": [
        "all",
        "fire",
        "water",
        "wind",
        "earth"
    ]

// Стало 
// теперь каждый фильтр — это не просто значение, а объект с описанием:
"filters": [
    {
        "name": "all",
        "label": "Все",
        "className": "btn-outline-dark"
    },
    {
        "name": "fire",
        "label": "Огонь",
        "className": "btn-danger"
    },
    {
        "name": "water",
        "label": "Вода",
        "className": "btn-primary"
    },
    {
        "name": "wind",
        "label": "Ветер",
        "className": "btn-success"
    },
    {
        "name": "earth",
        "label": "Земля",
        "className": "btn-secondary"
    }
]

// Зачем? Теперь один фильтр содержит всю информацию о себе. name, label, className
// Логическое имя: name: "fire"
// Используется в коде:
hero.element === filter.name


// !ВАЖНО. После изменения JSON - перезагружаем сервер

// 20
// Можно сделать так


{filters.map(filter => {
    return (
        <option
            key={filter.name}
            value={filter.name}
        >
            {filter.label}
        </option>
    )
})}


/// что бы не  подставлялось значение "all" в поле "Выбрать элемент героя"
{
   filters
  .filter(filter => filter.name !== "all")
  .map(({ name, label }) => (
      <option key={name} value={name}>
          {label}
      </option>
  ))
}


// 21
// Мы изменили db.json. Но теперь задаем вопрос: Кто будет пользоваться фильтрами?
// Минимум два компонента: 
// 1 - HeroesFilters — чтобы рисовать кнопки.
// 2 - HeroesAddForm — чтобы рисовать <option>.
// Если данные нужны нескольким компонентам, то хранить их в useState одного из компонентов уже не подходит. 
// Возникает решение: Будем хранить фильтры в Redux.

//  Проверяем reducer
const initialState = {
    heroes: [],
    heroesLoadingStatus: 'idle',
    filters: []
} 
// Вопрос: Достаточно ли этого? Нет. Почему? Потому что при загрузке фильтров тоже могут быть состояния:
// загрузка; успех; ошибка. Точно так же, как у героев.

// Поэтому добавляем: filtersLoadingStatus
const initialState = {
    heroes: [],
    heroesLoadingStatus: 'idle',
    filters: [],
    filtersLoadingStatus: 'idle'
}

// Шаг 4. Какие события могут происходить?  Разработчик думает не о коде. Он думает о событиях. Для героев были события:
Начали загружать
↓

Успешно загрузили
↓

Ошибка

// Для фильтров абсолютно такие же события.
// Поэтому появляются три action. filtersFetching() filtersFetched(filters) filtersFetchingError()
//   actions -> 
export const filtersFetching = () => {
    return {
        type: 'FILTERS_FETCHING'
    }
}

export const filtersFetched = (filters) => {
    return {
        type: 'FILTERS_FETCHED',
        payload: filters
    }
}

export const filtersFetchingError = () => {
    return {
        type: 'FILTERS_FETCHING_ERROR'
    }
}

// 22
// Добавляем reducer

case 'FILTERS_FETCHING':
    return {
        ...state,
        filtersLoadingStatus: 'loading'
    }


case 'FILTERS_FETCHED':
    return {
        ...state,
        filters: action.payload,
        filtersLoadingStatus: 'idle'
    }


case 'FILTERS_FETCHING_ERROR':
    return {
        ...state,
        filtersLoadingStatus: 'error'
    }


=============================================================================
// У тебя теперь в голове должна закрепиться схема:

Компонент
   ↓
request()
   ↓
useHttp
   ↓
.then() / .catch()
   ↓
dispatch(action)
   ↓
action creator
   ↓
reducer
   ↓
Redux state
   ↓
useSelector
   ↓
React перерисовывает компонент

///////////////////////////////////
// Теперь можно вернуть правильный URL /filters и таким же пошаговым способом проверить успешную цепочку:
request
→ filtersFetched
→ dispatch
→ reducer
→ state.filters
→ useSelector
→ filters.map()




// 23

// 
// Получим фильтры из state
const {filters, filtersLoadingStatus} = useSelector(state => state);

// лучше всего так
const filters = useSelector(state => state.filters);
const filtersLoadingStatus = useSelector(state => state.filtersLoadingStatus);


// 24
// Сейчас как раз хороший момент сделать renderFilters в  HeroesAddForm.js
// Это будет ф-ция выводящая фильтры
// Проверяем, что HeroesAddForm получает фильтры

console.log('filters из Redux:', filters);

// 25
// Создаем саму функцию

const renderFilters = (filters, status) => {
    console.log('renderFilters запущен');
    console.log('получили filters:', filters);
    console.log('получили status:', status);
}

//  Вызываем функцию в JSX На месте, где сейчас <option>:
  {renderFilters(filters, filtersLoadingStatus)}

Теперь поток будет такой: Когда приложение открывается:
HeroesFilter появился
        |
        ↓
useEffect()
        |
        ↓
dispatch(filtersFetching())
        |
        ↓
Redux:
filtersLoadingStatus = "loading"
        |
        ↓
GET /filters
        |
        ↓
dispatch(filtersFetched(data))
        |
        ↓
Redux:
filters = [
 {
  name:"fire",
  label:"Огонь"
 }
]



// 26
// Добавляем проверку загрузки в renderFilters

if (status === 'loading') {
      console.log('Filters still loading ...');
      return (
          <option>
              Filter loading ...
          </option>
      )
  }

  if (status === "error") {
      console.log('Error filter loading ...');
      return (
          <option>
              Filter error ...
          </option>
      )
  }




/// 27
/// Добавляем успешный вывод

if (filters && filters.length > 0) {
      console.log('Filters are ready, create option');
      return filters.map(filter => {
          console.log('Current filter ', filter);
                return (
                    <option key={filter.name} value={filter.name}>
                        {filter.label}
                    </option>
                );
      })
  }


/// 28
// Важно установить начальное значение фильтра. Первым элементом в списке идет "fire",
//  если мы захотим создать персонажа, с этим элементом, он сразу идет первым в списке, но просто создав персонажа,
// оставив по умолчанию "огонь", это значение не запишется в state
// Обязательно протестить

const [heroElement, setHeroElement] = useState('fire');



==============================================================================
/// . Теперь вся схема целиком
                Redux Store
                    │
                    │
                    │ filters
                    ↓
          ┌─────────────────────┐
          │   HeroesAddForm     │
          └─────────────────────┘
                    │
                    │
                    │
                    ↓
    useSelector(state => state.filters)
                    │
                    ↓
              filters = [
                { name:'all', label:'Все' },
                { name:'fire', label:'Огонь' },
                { name:'water', label:'Вода' }
              ]
                    │
                    │
                    ↓
renderFilters(filters, filtersLoadingStatus)
                    │
                    │
                    ↓
          ┌──────────────────┐
          │  renderFilters() │
          └──────────────────┘
                    │
                    │ проверяем status
                    ↓
                'idle'
                    │
                    ↓
             filters.map(...)
                    │
        ┌───────────┼───────────┐
        ↓           ↓           ↓
     filter1      filter2     filter3
        ↓           ↓           ↓
    <option>     <option>     <option>
       Все         Огонь        Вода
        │           │           │
        └───────────┼───────────┘
                    ↓
                 массив
                    ↓
                <select>
                    ↓
              браузер показывает
              Все / Огонь / Вода


---------------------------------------------------------------------------------------------------------------------------------------
---------------------------------------------------------------------------------------------------------------------------------------
---------------------------------------------------------------------------------------------------------------------------------------

Важно понять кто кого вызывает. Дальше теория того что происходит






1. Сначала появляется HeroesAddForm

React вызывает:

const HeroesAddForm = () => {

Внутри него выполняется:

const filters = useSelector(state => state.filters);
const filtersLoadingStatus = useSelector(state => state.filtersLoadingStatus);

Redux Store в этот момент, например, содержит:

{
    heroes: [],
    heroesLoadingStatus: 'idle',

    filters: [
        {
            name: 'all',
            label: 'Все'
        },
        {
            name: 'fire',
            label: 'Огонь'
        },
        {
            name: 'water',
            label: 'Вода'
        }
    ],

    filtersLoadingStatus: 'idle'
}

Поэтому: filters  получает:

[
    { name: 'all', label: 'Все' },
    { name: 'fire', label: 'Огонь' },
    { name: 'water', label: 'Вода' }
]

А: filtersLoadingStatus получает: 'idle'
2. React доходит до <select>

У тебя написано:

<select>
    {
        renderFilters(filters, filtersLoadingStatus)
    }
</select>

Вот здесь очень важно понять:

renderFilters НЕ запускается сам

Его запускает вот эта строка:

renderFilters(filters, filtersLoadingStatus)

То есть происходит:

renderFilters(
    filters,
    filtersLoadingStatus
)

В реальности это примерно:

renderFilters(
    [
        { name: 'all', label: 'Все' },
        { name: 'fire', label: 'Огонь' },
        { name: 'water', label: 'Вода' }
    ],
    'idle'
)
///
3. Заходим внутрь renderFilters

Твоя функция:

const renderFilters = (filters, status) => {

Получает два аргумента:

filters → массив фильтров
status  → 'idle'

Можно представить так:

renderFilters(
    ↓
    filters = [
        { name: 'all', label: 'Все' },
        { name: 'fire', label: 'Огонь' },
        { name: 'water', label: 'Вода' }
    ],

    ↓
    status = 'idle'
)

Поэтому: console.log(filters); выведет массив.

А: console.log(status); выведет: idle
4. Проверяем status

Функция делает:

if (status === 'loading') {
    return <option>Filter loading ...</option>;
}

///
Но: status === 'idle'
Поэтому этот if пропускаем.

Потом:

if (status === 'error') {

тоже пропускаем.

И доходим сюда:

if (filters && filters.length > 0) {

У нас:

filters.length === 3

Поэтому заходим внутрь.

5. Запускается map

Теперь:

return filters.map(filter => {

Вот здесь происходит очень интересная вещь.

Допустим:

filters = [
    { name: 'all', label: 'Все' },
    { name: 'fire', label: 'Огонь' },
    { name: 'water', label: 'Вода' }
]

map берёт элементы по одному.

Первый проход
filter =
{
    name: 'all',
    label: 'Все'
}

Выполняется:

return (
    <option key={filter.name} value={filter.name}>
        {filter.label}
    </option>
);

То есть получается:

<option key="all" value="all">
    Все
</option>
Второй проход

Теперь:

filter =
{
    name: 'fire',
    label: 'Огонь'
}

Получаем:

<option key="fire" value="fire">
    Огонь
</option>
Третий проход
filter =
{
    name: 'water',
    label: 'Вода'
}

Получаем:

<option key="water" value="water">
    Вода
</option>
6. Что делает map

Вот это:

filters.map(filter => {
    return <option>...</option>
});

можно мысленно представить так:

БЫЛО:

filters
   ↓
[
  filter1,
  filter2,
  filter3
]


             map
              ↓

СТАЛО:

[
  <option>Все</option>,
  <option>Огонь</option>,
  <option>Вода</option>
]

То есть map преобразует один массив в другой массив.

Было:

[
    объект,
    объект,
    объект
]

Стало:

[
    <option>...</option>,
    <option>...</option>,
    <option>...</option>
]
7. Что возвращает renderFilters

Вот это очень важно.

В конце:

return filters.map(...)

Поэтому renderFilters() возвращает React-элементы:

[
    <option>Все</option>,
    <option>Огонь</option>,
    <option>Вода</option>
]

И теперь возвращаемся назад туда, откуда мы вызвали функцию:

<select>
    {
        renderFilters(filters, filtersLoadingStatus)
    }
</select>

Получается примерно:

<select>

    [
        <option>Все</option>,
        <option>Огонь</option>,
        <option>Вода</option>
    ]

</select>

React понимает этот массив и отрисовывает:

<select>
    <option>Все</option>
    <option>Огонь</option>
    <option>Вода</option>
</select>