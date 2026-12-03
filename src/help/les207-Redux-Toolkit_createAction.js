// createAction — это функция из Redux Toolkit, которая помогает быстро создать action creator.
// в современном Redux Toolkit createAction используется заметно реже, чем createSlice.

// createAction - в качестве аргументов, желательно передавать строки
// первым аргументом createAction ожидает строку — type action'а.

// Логика в том, что когда создаем actions,  становится очень много однинакового кода  и хотелось бы это упростить
// В этом и помогает createAction

// 1
// action -> index.js
// импортируем createAction
import { createAction } from "@reduxjs/toolkit";


// 2
// createAction - ф-ция принимает 2 аргумента: 1 - тип действия, 2 - вспомогательная ф-ция
// Возьмем actionCreator - heroesFetching, и восспользуемся createAction, что бы сделать тоже самое
// было
export const heroesFetching = () => {
    return {
        type: 'HEROES_FETCHING'
    }
}

// стало
export const heroesFetching = createAction('HEROES_FETCHING');


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим,


// 3
// Далее разберем heroesFetched т.к. тут еще есть аргумент heroes, нужно понять как его использовать
// Было

export const heroesFetched = (heroes) => {
    return {
        type: 'HEROES_FETCHED',
        payload: heroes
    }
}

// Стало
export const heroesFetched = createAction('HEROES_FETCHED')


// /Сделаем с остальными ф-циями тоже самое

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверим, пока без доп. агрумента heroes. Все должно работать и без него
// Т.е. часть payload: heroes автоматически будет передаваться,
//  и это можно наблюдать в нешей консоли Redux Store, в глобальном state

// Но если мы попытаемся передать доп. аргументы в ввызов actionCreator, то они не будут никуда передаваться
// fetchHeroes - вот тут попытаемся передать доп. аргумент
// fetchHeroes - это комплексный actionCreator, он самодостаточный, поэтому его не нужно трогать

// ниже пример передачи доп. параметра, который никчему не приведет


// стало
export const fetchHeroes = (request) => (dispatch) => {
    dispatch(heroesFetching());
    request("http://localhost:3001/heroes")
        .then(data => dispatch(heroesFetched(data, 'adsfdasf')))   // передали доп. строку. Она никуда не выведется
        .catch(() => dispatch(heroesFetchingError()))
}



// 5
// часть payload автоматически будет передаваться
// Но в редких случаях нам нужно payload создавать самостоятельно
// Тут есть небольшое правило. Нужно стараться в reducer не передавать больше одного поля.
// Все действия, которые необходимо выполнить, нужно делать в actionCreator. И потом когда все готово,
//  в reducer передаем одно значение, которое приходит в качестве payload
// Таким образом, код будет простым и удобным для чтения