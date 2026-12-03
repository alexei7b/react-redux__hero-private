// При добавление кол-ва действий в приложении, у нас очень сильно будет разрастаться reducer
// actionCreators обычно можно разделить на разные файлы, в соответствии с логикой работы приложения
// C reducer так не получится, как с  actionCreators

//  Поэтому в reducers у нас есть ф-ционал по фильтрации героев
case 'HEROES_FETCHED':
    return {
        ...state,
        heroes: action.payload,
        // ЭТО МОЖНО СДЕЛАТЬ И ПО ДРУГОМУ
        // Я специально показываю вариант с действиями тут, но более правильный вариант
        // будет показан в следующем уроке
        filteredHeroes: state.activeFilter === 'all' ? 
                        action.payload : 
                        action.payload.filter(item => item.element === state.activeFilter),
        heroesLoadingStatus: 'idle'
    }

// вынесем его в HeroList.js, что бы оптимизировать работу


// HeroList.js
// 1

// было
сonst {filteredHeroes, heroesLoadingStatus} = useSelector(state => state);

// стало

const filteredHeroes = useSelector(state => {
    if(state.activeFilter === "all"){
        return state.heroes;
    }else{
        return state.heroes.filter(item => item.element === state.activeFilter)
    }
})

const heroesLoadingStatus = useSelector(state => state.heroesLoadingStatus);

=============================================================================================================
// 2
// Уберем лишние зависимости в reducer
filteredHeroes: []   // - удаляем

// удаляем все части где в редюсаре используется filterd

//////////////////////////  
//  было
    
const initialState = {
    heroes: [],
    heroesLoadingStatus: 'idle',
    filters: [],
    filtersLoadingStatus: 'idle',
    activeFilter: 'all',
    filteredHeroes: []
}

const reducer = (state = initialState, action) => {
    switch (action.type) {
        case 'HEROES_FETCHING':
            return {
                ...state,
                heroesLoadingStatus: 'loading'
            }
        case 'HEROES_FETCHED':
            return {
                ...state,
                heroes: action.payload,
                // ЭТО МОЖНО СДЕЛАТЬ И ПО ДРУГОМУ
                // Я специально показываю вариант с действиями тут, но более правильный вариант
                // будет показан в следующем уроке
                filteredHeroes: state.activeFilter === 'all' ? 
                                action.payload : 
                                action.payload.filter(item => item.element === state.activeFilter),
                heroesLoadingStatus: 'idle'
            }
        case 'HEROES_FETCHING_ERROR':
            return {
                ...state,
                heroesLoadingStatus: 'error'
            }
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
        case 'ACTIVE_FILTER_CHANGED':
            return {
                ...state,
                activeFilter: action.payload,
                filteredHeroes: action.payload === 'all' ? 
                                state.heroes :
                                state.heroes.filter(item => item.element === action.payload)
            }
        // Самая сложная часть - это показывать новые элементы по фильтрам
        // при создании или удалении
        case 'HERO_CREATED':
            // Формируем новый массив    
            let newCreatedHeroList = [...state.heroes, action.payload];
            return {
                ...state,
                heroes: newCreatedHeroList,
                // Фильтруем новые данные по фильтру, который сейчас применяется
                filteredHeroes: state.activeFilter === 'all' ? 
                                newCreatedHeroList : 
                                newCreatedHeroList.filter(item => item.element === state.activeFilter)
            }
        case 'HERO_DELETED': 
            // Формируем новый массив
            const newHeroList = state.heroes.filter(item => item.id !== action.payload);
            return {
                ...state,
                heroes: newHeroList,
                // Фильтруем новые данные по фильтру, который сейчас применяется
                filteredHeroes: state.activeFilter === 'all' ? 
                                newHeroList : 
                                newHeroList.filter(item => item.element === state.activeFilter)
            }
        default: return state
    }
}

export default reducer;


//////////////////////////    Стало

const initialState = {
    heroes: [],
    heroesLoadingStatus: 'idle',
    filters: [],
    filtersLoadingStatus: 'idle',
    activeFilter: 'all'
}

const reducer = (state = initialState, action) => {
    switch (action.type) {
        case 'HEROES_FETCHING':
            return {
                ...state,
                heroesLoadingStatus: 'loading'
            }
        case 'HEROES_FETCHED':
            return {
                ...state,
                heroes: action.payload,
                heroesLoadingStatus: 'idle'
            }
        case 'HEROES_FETCHING_ERROR':
            return {
                ...state,
                heroesLoadingStatus: 'error'
            }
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
        case 'ACTIVE_FILTER_CHANGED':
            return {
                ...state,
                activeFilter: action.payload,
            }

        case 'HERO_CREATED':

            return {
                ...state,
                heroes: [...state.heroes, action.payload]
            }
        case 'HERO_DELETED':
            return {
                ...state,
                heroes: state.heroes.filter(item => item.id !== action.payload),
            }
        default: return state
    }
}

export default reducer; 

=============================================================================================================

// 3
// Разделим reducer на два отдельных файла filters.js и heroes.js

// вынесем в heroes.js все что связанно с героями и их статусами загрузки
// а так же переименуем reducer в heroes

// heroes.js

const initialState = {
    heroes: [],
    heroesLoadingStatus: 'idle'
}

const heroes = (state = initialState, action) => {
    switch (action.type) {
        case 'HEROES_FETCHING':
            return {
                ...state,
                heroesLoadingStatus: 'loading'
            }
        case 'HEROES_FETCHED':
            return {
                ...state,
                heroes: action.payload,
                heroesLoadingStatus: 'idle'
            }
        case 'HEROES_FETCHING_ERROR':
            return {
                ...state,
                heroesLoadingStatus: 'error'
            }

        case 'HERO_CREATED':

            return {
                ...state,
                heroes: [...state.heroes, action.payload]
            }
        case 'HERO_DELETED':
            return {
                ...state,
                heroes: state.heroes.filter(item => item.id !== action.payload),
            }
        default: return state
    }
}

export default heroes;


// вынесем в filters.js все что связанно с героями и их статусами загрузки
// filters.js

const initialState = {
    filters: [],
    filtersLoadingStatus: 'idle',
    activeFilter: 'all'
}

const filters = (state = initialState, action) => {
    switch (action.type) {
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
        case 'ACTIVE_FILTER_CHANGED':
            return {
                ...state,
                activeFilter: action.payload,
            }

        default: return state
    }
}

export default filters;




// 4
// Далее нам нужно скомбинировать эти две ф-ции: filters.js, heroes.js что бы они работали вместе
// это делается через combineReducers - redux. combineReducers - принимает в себя объект

// Для этого зайдем в store и там мы создавали наш глобальный store при помощи ф-ции reducer


// было
// store -> index.js
import { createStore } from 'redux';
import reducer from '../reducers';

const store = createStore(reducer, window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__());

export default store;

// Стало
import { createStore, combineReducers } from 'redux';
import heroes from '../reducers/heroes';
import filters from '../reducers/filters';

const store = createStore(combineReducers({ heroes, filters }), window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__());

export default store;

// 5
// Т.к. мы разделили reducer на два отдельных файла, то и получение данных из него нужно привести в надлежащую норму

// HeroesAddForm.js
// было
const {filters, filtersLoadingStatus} = useSelector(state => state);

// стало
const { filters, filtersLoadingStatus } = useSelector(state => state.filters);


// и тоже самое с файлом
// HeroesFilters.js


// 6
// Далее переходим в HeroList.js, 

// Сразу спиннер  получаем из heroes.js
// было
const heroesLoadingStatus = useSelector(state => state.heroesLoadingStatus);

// стало
const heroesLoadingStatus = useSelector(state => state.heroes.heroesLoadingStatus);


// Далее тут чуть сложнее т.к. есть ф-ционал сразу из 2-х кусков state (filters и heroes)
-----------------------------------------------------------------------------------------------------------------------
// Это видно вот тут
const filteredHeroes = useSelector(state => {
        if (state.activeFilter === "all") {
            return state.heroes;   // эту часть мы должны получить из heroes.js
        } else {
            return state.heroes.filter(item => item.element === state.activeFilter)  // activeFilter - из filters.js
        }
    })

------------------------------------------------------------------------------------
// Второй подход
---------------------------------------------------------------------------------
const HeroesList = () => {
    const { heroes, heroesLoadingStatus } = useSelector(state => state.heroes);
    const activeFilter = useSelector(state => state.filters.activeFilter);

    const filteredHeroes = heroes.filter(hero => {
        if (activeFilter === 'all') {
            return true;
        }
        return hero.element === activeFilter;
    })

==============================================================================================================
// ПЛОХОЙ ПРИМЕР: Создание комбинированного объекта из двух разных файлов,  
const someState = useSelector(state => ({
    activeFilter: state.filters.activeFilter,
    heroes: state.heroes.heroes
}))

// Проблема в том, что при каждом изменении этот компоненет будет перерисовываться. ПОЭТОМУ НЕ используем это
==============================================================================================================

// ОДИН из варианто решения - это использовать туже ф-цию, внутри useSelector, но чуть ее поправить.
// было 
const filteredHeroes = useSelector(state => {
        if (state.activeFilter === "all") {
            return state.heroes;   // эту часть мы должны получить из heroes.js
        } else {
            return state.heroes.filter(item => item.element === state.activeFilter)  // activeFilter - из filters.js
        }
    })

// Стало
const filteredHeroes = useSelector(state => {
        if (state.filters.activeFilter === "all") {  // 1
            return state.heroes.heroes;              // 2
        } else {
            return state.heroes.heroes.filter(item => item.element === state.filters.activeFilter) // 3,4
        }
    })

// тут мы обращаемся к разным кусочкам нашего state
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверяем работу

------------------------------------------------------------------------------------------------
// Такой код в среде разработчиков не очень привествуется. Почему? Добавим console.log
 const filteredHeroes = useSelector(state => {
        if (state.filters.activeFilter === "all") {
            console.log('render');   /// тут
            return state.heroes.heroes;
        } else {
            console.log('render');
            return state.heroes.heroes.filter(item => item.element === state.filters.activeFilter)
        }
    })

 // При клике на один и тот же фильтер ( на фильтр: "Все"),
 // будет происходит render т.е. вызывается useSelector и 
// Каждый раз, когда Redux store обновился, useSelector запускает эту функцию:
 Redux state изменился
        ↓
useSelector запускает selector
        ↓
filter(...)
        ↓
получаем новый массив
------------------------------------------------------------------------------------------------
=================================================================================================
// Чуть теории. Во втором примере
    const filteredHeroes = heroes.filter(hero => {
        if (activeFilter === 'all') {
            console.log('render')
            return true;
        } else {
            console.log('render')
            return hero.element === activeFilter;
        }
    })

// Я не увидел повторного render при нажатии на один и тот же фильтр, но оба похдода практически одинаковы
// по производительности в обычной ситуации. Но есть различия в организации кода.

// 1. Первый вариант
const filteredHeroes = useSelector(state => {
    if (state.filters.activeFilter === 'all') {
        return state.heroes.heroes;
    }

    return state.heroes.heroes.filter(
        item => item.element === state.filters.activeFilter
    );
});

// Здесь:
// - useSelector получает весь Redux state.
// - Самостоятельно выбирает нужные данные.
// - Выполняет фильтрацию внутри selector.
// Плюс: меньше кода в компоненте.

// 2. Второй вариант
// Здесь:
// - useSelector получает данные из Redux.
// - Компонент самостоятельно выполняет фильтрацию.
// - При каждом рендере компонента фильтрация выполняется заново.


// Сравнение. Третий вариант будет дальше

КРИТЕРИЙ                  | useSelector          | filter в компоненте  | createSelector
--------------------------|----------------------|----------------------|----------------------
Получение данных          | 1 useSelector        | 2 useSelector        | 1 useSelector
Где фильтрация            | В useSelector        | В компоненте         | В createSelector
Логика в компоненте       | Нет                  | Да                   | Нет
Мемоизация                | Нет                  | Нет                  | Да
Повторная фильтрация      | При вызове selector  | При каждом рендере   | При изменении входных
                          |                      | компонента           | данных
Производительность        | Хорошая              | Хорошая              | Лучше при сложных
                          | для малых данных     | для малых данных     | вычислениях
Переиспользование логики  | Ограниченное         | Ограниченное         | Удобное

=================================================================================================
=================================================================================================

 // 7


 // Нужно использовать мемоизацию значения. Используем библиотеку reselect,
 // ее главная задача это создать мемоизированный селектор в качестве ф-ции
 // установим в проект библ. reselect
 npm i reselect --save

// Зачем createSelector?
// Представь, что HeroesList перерисовался по другой причине.
// Например, изменилось другое значение Redux, которое ты используешь в компоненте, 
// или обновился его локальный state.

// В таком случае:
// - Обычный .filter() выполнится снова.
// - createSelector проверит входные данные и, если они прежние, вернёт сохранённый результат без повторной фильтрации.
// Вот в этом и заключается преимущество мемоизации.

// То есть createSelector оптимизирует не количество рендеров React, а количество повторных вычислений селектора.


 // 8
 // Импортируем ф-цию createSelector  в HeroesList.js
 import { createSelector } from 'reselect';

 // На github довольно сложные примеры по использованию этой ф-ции.
 // В итоге мы создаем такую констукцию
// смысл createSelector в том, что он самостоятельно получает необходимые данные из Redux state.

// пока создадим эту ф-цию в самом вверху компонента HeroesList т.к. из нее потом получим 
 // filteredHeroes 
 const filteredHeroesSelector = createSelector(
        (state) => state.filters.activeFilter,   // 1 - арг.- это ф-ция, в нее мы помещаем значение из state filters
        (state) => state.heroes.heroes,          // 2 - арг.- это ф-ция, в нее мы помещаем значение из state heroes
        (filter, heroes) => {                    // 3 - арг.- это результирующая ф-ция, она получает все предыдущие знач. 
            if (filter === "all") {
                console.log('render')
                return heroes;                                          // то что мы хотим вернуть как  итог 
            } else {
                return heroes.filter(item => item.element === filter)   // то что мы хотим вернуть как  итог 
            }
        }

    );



 // Итого: Было
 const filteredHeroes = useSelector(state => {
        if (state.filters.activeFilter === "all") {
            console.log('render')
            return state.heroes.heroes;
        } else {
            return state.heroes.heroes.filter(item => item.element === state.filters.activeFilter)
        }
    })


 // Стало
 const filteredHeroesSelector = createSelector(
    (state) => state.filters.activeFilter,
    (state) => state.heroes.heroes,
    (filter, heroes) => {
        if (filter === "all") {
            console.log('render')
            return heroes;
        } else {
            return heroes.filter(item => item.element === filter)
        }
    }

);

// И далее используем созданную функцию селектор - filteredHeroesSelector, и поместим ее в useSelector 
const filteredHeroes = useSelector(filteredHeroesSelector)


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// Проверяем работу - при клике на один и тот же фильтер не будет двойного render. 
// В этом и смысл использования createSelector. Это частый случай в практике!