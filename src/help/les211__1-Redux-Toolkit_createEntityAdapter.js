// createEntityAdapter — это инструмент Redux Toolkit для удобной работы с коллекциями сущностей: героями,
// пользователями, товарами и т.д. (облегчает и упрощает работу)

// В твоём проекте с героями он как раз очень хорошо подходит.
// Проблема без createEntityAdapter
// Сейчас у тебя:

const initialState = {
    heroes: [],
    heroesLoadingStatus: 'idle'
}

// Герои хранятся обычным массивом:

heroes: [
    { id: 1, name: 'Первый герой' },
    { id: 2, name: 'Второй герой' },
    { id: 3, name: 'Третий герой' }
]

// И тебе приходится самому писать:
// для добавления,
state.heroes.push(action.payload)

// для удаления,
state.heroes = state.heroes.filter(item => item.id !== action.payload)

// createEntityAdapter говорит:
// Давай Redux Toolkit сам организует эту коллекцию и даст тебе готовые операции.

// Как выглядит
// Например:

import { createEntityAdapter } from '@reduxjs/toolkit';

const heroesAdapter = createEntityAdapter();

// Теперь у тебя есть адаптер для героев.
// Он предоставляет готовые методы:
heroesAdapter.addOne(...)
heroesAdapter.addMany(...)
heroesAdapter.removeOne(...)
heroesAdapter.removeMany(...)
heroesAdapter.updateOne(...)
heroesAdapter.setAll(...)
heroesAdapter.removeAll(...)

// То есть вместо:
state.heroes.push(hero)

// можно использовать:
heroesAdapter.addOne(state, hero)

// А вместо:
state.heroes = state.heroes.filter(...)

// можно использовать:
heroesAdapter.removeOne(state, id)

// Но самое главное — как он хранит данные
// Вот здесь и заключается основная идея. Вместо:
{
    heroes: [
        { id: 1, name: 'Iron Man' },
        { id: 2, name: 'Batman' }
    ]
}

// adapter обычно организует сущности так:
{
    ids: [1, 2],

    entities: {
        1: { id: 1, name: 'Iron Man' },
        2: { id: 2, name: 'Batman' }
    }
}

// То есть:
ids
 ↓
[1, 2]

entities
 ↓
{
    1: {...},
    2: {...}
}
================================================================================
// Внедряем в проект 
================================================================================
// 1
// import в heroesSlice.js
import { createSlice, createAsyncThunk, createEntityAdapter } from "@reduxjs/toolkit";

// 2
// создадим новую переменную, которая будет включать в себя этот адаптер
const heroesAdapter = createEntityAdapter();
// вернет объект, у которого есть методы, каллбеэки, мемоизированне-селекторы (ф-ции котор. позволяют вытащить кусок store, 
// и у него будет определенная структура

// 3
// Адаптер передается в качестве начального значения
// убераем наш стандартный initialState
// было
const initialState = {
    heroes: [],
    heroesLoadingStatus: 'idle'
}

// стало
const initialState = heroesAdapter.getInitialState();
console.log(initialState)   // вернет {ids: Array(0), entities: {…}}entities: [[Prototype]]: Objectids: [][[Prototype]]: Object

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим. На странице ошибка. В консоли - {ids: Array(0), entities: {…}}entities: [[Prototype]]: Objectids: [][[Prototype]]: Object


// будет ошибка т.к. у нас до этого была др. структура initialState
// Так же мы можем добавить доплнительные  свойства в это состояние getInitialState
// Это делается через дополнительный объкт. Попробуем передать дополнительно - heroesLoadingStatus: 'idle'

const initialState = heroesAdapter.getInitialState({
    heroesLoadingStatus: 'idle'
});
console.log(initialState);

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим.  В консоли уже {ids: Array(0), entities: {…}, heroesLoadingStatus: 'idle'}


// 4
// Применим методы адаптора. По сути мы переписываем уже готовый код, с помощью нового инструмента
// Начнем с установки в state героев полученных от сервера - fetchHeroes.fulfilled

// Было
extraReducers: (buider) => {
    buider
        .addCase(fetchHeroes.pending, state => { state.heroesLoadingStatus = 'loading' })
        .addCase(fetchHeroes.fulfilled, (state, action) => {
            state.heroesLoadingStatus = 'idle';
            state.heroes = action.payload      // тут, то что получали записывали в св-во heroes
        })

// Стало
extraReducers: (buider) => {
    buider
        .addCase(fetchHeroes.pending, state => { state.heroesLoadingStatus = 'loading' })
        .addCase(fetchHeroes.fulfilled, (state, action) => {
            state.heroesLoadingStatus = 'idle';
            heroesAdapter.setAll(state, action.payload);   // дословно
        })

// дословно: heroesAdapter.setAll(state, action.payload);   
// во время того как наш запрос выполнился, мы используем адаптер и его метод .setAll
heroesAdapter.setAll
// Который возмет наш state (кусок, state c героями) и добавить в них, все что пришло от сервера action.payload
// При чем команда .setAll - возьмет все что было раньше в сущностях и заменит (перетрет),
// на то что мы получили от сервера

// Если необходимо взять новое значение, но при этом не стирать старые, то нужно было взять .setMany
=======================================================================================================================================
// Тут произошло 3 действия:
// 1    // Создaние адаптера
const heroesAdapter = createEntityAdapter(); 
// 2 - установка initalState, через метов адаптера .getInitialState()
const initialState = heroesAdapter.getInitialState({
    heroesLoadingStatus: 'idle'
});
// 3 - А потом мы использовали  heroesAdapter, для того что бы запускать какие нибудь команды
heroesAdapter.setAll(state, action.payload);
// эта команда произведет действие над state
=======================================================================================================================================

// 5

// Что бы убрать ошибку, но при этом посмотреть и убедиться что данные приходят.  Закомментируем на время
// HeroesList.js

// const elements = renderHeroesList(filteredHeroes);
    return (
        <TransitionGroup component="ul">
            // {elements}
        </TransitionGroup>
    )

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим. Ошибка уйдет. Смотрим devTools
// Видим запрос на сервер: heroes/fetchHeroes/pending      =>   heroesLoadingStatus(pin):'idle' => 'loading'
// Далее:  heroes/fetchHeroes/fullfilled                   => filtersLoadingStatus(pin):'loading' => 'idle'

// И в heroes видим такую структуру  ids: {0: 1, 1: 2, 2: 3, ...}  - выглядит как объект, но это массив, список ID героев
    ids: {0: 1, 1: 2, 2: 3, ...}
     ↑
     Redux DevTools показывает элементы массива через их индексы
     // Но здесь важный момент: Redux DevTools может отображать массив именно в таком виде, раскрывая его индексы.
    ids: {
    0: 1,
    1: 2,
    2: 3
-------------------------------------------------------------------------
//это часть state, которую создал createEntityAdapter для хранения героев
// state.heroes выглядит примерно так:
{
    ids: [1, 2, 3],

    entities: {
        1: { id: 1, name: 'Первый герой' },
        2: { id: 2, name: 'Второй герой' },
        3: { id: 3, name: 'Третий герой' }
    },

    heroesLoadingStatus: 'idle'
}


// Раннее мы получали данные в виде массива 
// 
// Сервер возвращал:
[
    { id: 1, name: 'Первый герой' },
    { id: 2, name: 'Второй герой' },
    { id: 3, name: 'Третий герой' }
]

// Сейчас сервер всё ещё присылает массив, но createEntityAdapter преобразует его в нормализованную структуру:  
//  ids + entities перед сохранением в Redux.


=======================================================================================================================================
// что бы получать данные из наших комплекса данных, без сторонних манипуляций
// Для этого createEntityAdapter как раз предоставляет готовые selectors.
// У createEntityAdapter есть 5 основных selectors, которые возвращает getSelectors():
// getSelectors() - ф-ция которая возвращает 5 основных selectors.

| Selector         | Что возвращает          |
| ---------------- | ----------------------- |
| `selectIds`      | массив всех `id`        |
| `selectEntities` | объект `{ id: entity }` |
| `selectAll`      | массив всех сущностей   |
| `selectTotal`    | количество сущностей    |
| `selectById`     | одну сущность по `id`   |


// То есть идея такая:
                 Redux state
                     ↓
          ┌─────────────────────┐
          │ ids + entities      │
          └─────────────────────┘
                     ↓
             adapter selectors
                     ↓
        ┌────────────┼────────────┐
        ↓            ↓            ↓
    selectAll    selectById   selectIds
        ↓            ↓            ↓
     массив       герой       [ids]

=======================================================================================================================================

// 6
// Что бы применить какой нибудь селектор, нужно взять ф-цию getSelectors()
// heroesSlice.js
// экспортируем какую нибудь переменную export const {}
// обратимся к heroesAdapter.getSelectors (к адамптору, к его getSelectors), и внутри запустим ф-цию, 
// где говорим, что селекторы четко будут привязанные к героям:  (state => state.heroes) 
export default reducer;
export const {} = heroesAdapter.getSelectors(state => state.heroes);

// 7
// и так как нам нужно  получить просто список наших сущностей, используем команду - selectAll

export const {selectAll} = heroesAdapter.getSelectors(state => state.heroes);

=======================================================================================================================================
// Что делает getSelectors()?

// heroesAdapter.getSelectors(...) возвращает объект примерно такого вида:
{
    selectIds: ...,
    selectEntities: ...,
    selectAll: ...,
    selectTotal: ...,
    selectById: ...
}
// Ты говоришь: Из этого объекта мне нужен только selectAll.
// А что делает state => state.heroes? Это очень важная часть:
state => state.heroes
// Она говорит adapter: Вот здесь, в Redux state, находится состояние моего heroesAdapter.
// Например, весь Redux state:
{
    heroes: {
        ids: [1, 2, 3],
        entities: {
            1: {...},
            2: {...},
            3: {...}
        },
        heroesLoadingStatus: 'idle'
    },

    filters: {
        ...
    }
}
// Adapter должен знать, где искать: ids,  entities
// Поэтому мы передаём: state => state.heroes
// В результате
export const { selectAll } =
    heroesAdapter.getSelectors(state => state.heroes);
// создаёт тебе selector: - selectAll
// который можно использовать: 
const heroes = useSelector(selectAll);

=======================================================================================================================================

// 8
// HeroesList.js
// selectAll импортируем 
import { heroDeleted, fetchHeroes, selectAll } from './heroesSlice';


// 9
// Исползуем slectAll в filteredHeroesSelector
// было
const HeroesList = () => {
    const filteredHeroesSelector = createSelector(
        (state) => state.filters.activeFilter,
        (state) => state.heroes.heroes,
        ...

// стало
const HeroesList = () => {
    const filteredHeroesSelector = createSelector(
        (state) => state.filters.activeFilter,
        selectAll,
        ...

// 10
// Расскоментируем elements
 const elements = renderHeroesList(filteredHeroes);
    return (
        <TransitionGroup component="ul">
            {elements}
        </TransitionGroup>
    )


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим. Все работает


// 11
// Проверим внутри селектора, какие данные приходят в heroes
const filteredHeroesSelector = createSelector(
        (state) => state.filters.activeFilter,
        selectAll,
        (filter, heroes) => {
            console.log(heroes);                   ///// вот тут
            if (filter === "all") {
                console.log('render')
                return heroes;
            } else {
                return heroes.filter(item => item.element === filter)
            }
        }

    );


// Получим такой же массив, что был раньше
(7) [{…}, {…}, {…}, {…}, {…}, {…}, {…}]


// 12
// Добавим героя используюя новый ф-ционал
// herosSlice.js

// было
const heroesSlice = createSlice({
    name: 'heroes',
    initialState,
    reducers: {
        heroCreated: (state, action) => {
            state.heroes.push(action.payload)
        },
        ......


// стало
const heroesSlice = createSlice({
    name: 'heroes',
    initialState,
    reducers: {
        heroCreated: (state, action) => {
            // state.heroes.push(action.payload)
            heroesAdapter.addOne(state, action.payload)  // вот тут добавляем новую сущность
        }

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим. Создадим героя. Смотрим devTools

// 13
// Так же и с удалением персонажа
// было
heroDeleted: (state, action) => {
    state.heroes = state.heroes.filter(item => item.id !== action.payload)
}

// стало
heroDeleted: (state, action) => {
    heroesAdapter.removeOne(state, action.payload);
}


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим. Удалим героя. Смотрим devTools



// Бывает, что кол-во модулей растет и где то нам нужно получить опять этот массив 
const filteredHeroesSelector = createSelector(

// Хорошим тоном будет, создание селектора только в одном месте, что бы не копипастить
// Обычно такие селекторы, мы помещаем в наши срезы типа heroesSlice.js

// 14
// import createSelector в heroesSlice.js
import { createSlice, createAsyncThunk, createEntityAdapter, createSelector } from "@reduxjs/toolkit";


// 15
// ранее мы экспортировали selectAll, но теперь будем использовать его только в этом файле, поэтому уберем export
// было 
export const {selectAll} = heroesAdapter.getSelectors(state => state.heroes);

// стало
const {selectAll} = heroesAdapter.getSelectors(state => state.heroes);


// 16
// Весь filteredHeroesSelector = createSelector, 
// вырежем из HeroesList.js и поставим в heroesSlice.js
 

const { selectAll } = heroesAdapter.getSelectors(state => state.heroes);
const filteredHeroesSelector = createSelector(
    (state) => state.filters.activeFilter,
    selectAll,
    (filter, heroes) => {
        console.log(heroes)
        if (filter === "all") {
            console.log('render')
            return heroes;
        } else {
            return heroes.filter(item => item.element === filter)
        }
    }
);

// и тут вижно что selectAll используется в этом же файле

// 17
// добавим  export для filteredHeroesSelector, т.к. теперь вместо экспорта selectAll,
// мы будем готовый селектор экспоровать 
const { selectAll } = heroesAdapter.getSelectors(state => state.heroes);
export const filteredHeroesSelector = createSelector(
    (state) => state.filters.activeFilter,
    selectAll,
    (filter, heroes) => {
        console.log(heroes)
        if (filter === "all") {
            console.log('render')
            return heroes;
        } else {
            return heroes.filter(item => item.element === filter)
        }
    }
);

// 18
// HeroesList.js
// Импортируем сюда filteredHeroesSelector т.к. тут уже есть  const filteredHeroes = useSelector(filteredHeroesSelector)
// было
import { heroDeleted, fetchHeroes, selectAll } from './heroesSlice';

// стало
import { heroDeleted, fetchHeroes, filteredHeroesSelector } from './heroesSlice';

.....
// далее видно что мы ее используем
const filteredHeroes = useSelector(filteredHeroesSelector);

// 19
// Можно удалить импорт createSelector т.к. он не используется
import { createSelector } from 'reselect';  // удалить

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим.



// ДЗ. Сделать тоже самое для filters