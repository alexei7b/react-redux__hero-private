// Задача для этого компонента:
// !Фильтарация героев. 
// Фильтры должны формироваться на основании загруженных данных
// Фильтры должны отображать только нужных героев при выборе
// Активный фильтр имеет класс active
// Изменять json-файл для удобства МОЖНО!
// Представьте, что вы попросили бэкенд-разработчика об этом


=================================================================================================
=================================================================================================
=================================================================================================
// Теория по задаче:
=================================================================================================
// Вот это как раз самая важная часть понимания Redux. 
// И нет, ты не должен был «угадать», что нужен именно filter. 
// Это следует из задачи и из того, что ты хочешь изменить в state.

// Разберём от начала.

// Eго нужно добавить в state. (aктивный фильтр)
// reducer -> index.js
activeFilter: 'all'

// А задача говорит:
// Активный фильтр имеет класс active.
// Значит тебе нужно где-то хранить информацию:
// Какой фильтр сейчас выбран?
// Ты уже создал:

activeFilter: 'all'

// Теперь возникает вопрос:
// Как сообщить reducer, что пользователь нажал, например, «Огонь»?
// Именно для этого action должен передать данные.

// 1. Пользователь нажал «Огонь»
// Ты должен сообщить Redux:

dispatch(filtersChanged('fire'))

// То есть ты говоришь:
// «Фильтр изменился. Новый фильтр — fire».
// Отсюда становится понятно, что action должен принять этот filter:

// Создадим actionCreator
// actions -> index.js
export const filtersChanged = (filter) => {

// filter здесь — обычный параметр JavaScript-функции.

// 2. Куда положить 'fire'?
// В action:

return {
    type: 'FILTERS_CHANGED',
    payload: filter
}

// После вызова:

filtersChanged('fire')

// получится обычный объект:

{
    type: 'FILTERS_CHANGED',
    payload: 'fire'
}

// То есть payload — это данные, которые ты хочешь передать дальше.

// 3. Redux передаёт этот объект reducer
// Reducer получает:

(state, action)

// где action будет:

{
    type: 'FILTERS_CHANGED',
    payload: 'fire'
}

// Поэтому ты можешь написать:

case 'FILTERS_CHANGED':
    return {
        ...state,
        activeFilter: action.payload
    }

// И получится:

activeFilter: 'fire'

// Как самому понимать, когда нужен payload?
// Задавай себе простой вопрос:
// «Должен ли reducer узнать какие-то данные от того, кто сделал dispatch?»
// Если нет:

dispatch(filtersFetching())

// достаточно:

{
    type: 'FILTERS_FETCHING'
}

// Reducer просто знает:
// Началась загрузка фильтров.
// Если да, нужны данные:

dispatch(filtersChanged('fire'))

// Потому что reducer должен знать:
// Какой именно фильтр выбрали?
// Поэтому:

{
    type: 'FILTERS_CHANGED',
    payload: 'fire'
}
// И ещё важный момент
// Ты мог назвать параметр вообще как угодно:

// Давай один маленький шаг за раз. Сейчас не трогаем фильтрацию героев и active.
=================================================================================================
=================================================================================================
=================================================================================================
=================================================================================================


// 1
// Шаг 1. Нам нужно хранить выбранный фильтр. Сейчас у нас Redux знает:
filters: [...]
filtersLoadingStatus: 'idle'

// Добавим ещё:
activeFilter: 'all'

// Почему 'all'?
// Потому что при запуске приложения логично показывать всех героев.

// Смотрим результат 
const activeFilter = useSelector(state => state.activeFiler);

console.log('activeFilter:', activeFilter);


// 2
// Следующим шагом сделаем filterChanged в actions.js, чтобы не писать dispatch({...}) вручную.

export const filterChanged = (filter) => {
    return {
        type: 'FILTER_CHANGED',
        payload: filter
    }
}

// Проверяем что action доступен
import { filtersChanged } from "../../actions";
const dispatch = useDispatch();

// далее прям на кнопке (временно)
<button
    className="btn btn-outline-dark active"
    onClick={() => dispatch(filtersChanged())}
>
    Все
</button>



// 3
// Сейчас следующий маленький шаг — научить reducer принимать выбранный фильтр.
// Добавь в switch новый case: 
// можно в reducer все сделать по шагам:
case 'FILTERS_CHANGED':
    console.log(action);
    
    return state;

// далее:


case 'FILTER_CHANGED':
    console.log('action:', action); // сразу моно проверить
    return {
        ...state,
        activeFilter: action.payload
    }


// Схема 
    action
  │
  ├── type: "FILTERS_CHANGED"
  │
  └── payload: "fire"
                 ↑
          action.payload




// Тестим. Добавим временно
<button
    className="btn btn-outline-dark active"
    onClick={() => dispatch(filtersChanged('all'))}
>
    Все
</button>



// 4
// Следующий шаг — отправить action при клике
// Пока сделаем только клик, не будем ещё заниматься active и фильтрацией героев.

// filterChanged
import { filtersFetched, filtersFetching, filtersFetchedError, filterChanged } from '../../actions';

// Шаг 2. Получаем activeFilter из Redux
const dispatch = useDispatch();  // уже есть


// 5
// Сделаем обработчик клика

const onFilterChanged = (filter) => {
    console.log('Нажали на фильтр:', filter);
    dispatch(filterChanged(filter));
}

// 6
// Подключаем пока только кнопку «Огонь»
<button className="btn btn-danger" onClick={() => onFilterChanged('fire')}>Огонь</button>


/// 7
// Добавляем filters из Redux
const filters = useSelector(state => state.filters);
console.log('Фильтры из Redux:', filters);


// следующим шагом сделаем остальные кнопки из массива filters, а не вручную.
{filters.map(filter => {
    console.log('Рендерим фильтр:', filter);

    return (
        <button
            key={filter.name}
            className={`btn ${filter.className}`}    // className- есть такое свойство в самом массиве filters, в каждом его объекте 
            onClick={() => onFilterChanged(filter.name)}
        >
            {filter.label}
        </button>
    );
})}


/// Проверяем нажимаю на фильтры
// В коноли должно быть
Нажали на фильтр: fire
HeroesFilters.js:19 Фильтры из Redux: (5) [{…}, {…}, {…}, {…}, {…}]
HeroesFilters.js:21 Текущий фильтр: fire


// 8
// переходим к шагу 2 — активный фильтр получает класс active.

${activeFilter === filter.name ? 'active' : ''
                    }

// веcь map
<div className="btn-group">
                    
    {filters.map(filter => {
        // console.log('Рендерим фильтр:', filter);
        console.log(
            'Фильтр:',
            filter.name,
            'Активный:',
            activeFilter === filter.name
        );
        return (
            <button
                key={filter.name}
                className={`btn ${filter.className} ${activeFilter === filter.name ? 'active' : ''
                    }`}
                onClick={() => onFilterChanged(filter.name)}
            >
                {filter.label}
            </button>
        );
    })}
</div>

-----------------------------------------------------------------------------------------------------------
-----------------------------------------------------------------------------------------------------------
-----------------------------------------------------------------------------------------------------------
// 9
// Теперь самое интересное — фильтрация героев. За это отвечает HeroesList.js 
// именно эта строка
const { heroes, heroesLoadingStatus } = useSelector(state => state);

// У нас уже есть activeFilter в HeroesFilters.js.
// Например: activeFilter = 'fire'
// И есть:
heroes = [
    { name: 'Первый герой', element: 'fire' },
    { name: 'Неизвестный герой', element: 'wind' },
    { name: 'Морской герой', element: 'water' },
    ...
]
// Нам нужно получить:
activeFilter = fire
             ↓
           heroes
             ↓
          filter()
             ↓
heroes с element === fire

// Шаг 1 — получаем activeFilter. В HeroesList добавь:
const { heroes, heroesLoadingStatus, activeFilter } = useSelector(state => state);
// И сразу лог:

console.log('Все герои:', heroes);
console.log('Активный фильтр:', activeFilter);

// Когда страница загрузится, должно быть примерно:
// Все герои: Array(7)
// Активный фильтр: all
// Потом нажимаешь Огонь в HeroesFilters. Там уже происходит:
dispatch(filterChanged('fire'));
// Redux изменяет: activeFilter: 'fire'
// И HeroesList получает новое значение через: 
useSelector(state => state)
// В консоли должно появиться: Активный фильтр: fire

// Почему HeroesList вообще перерисуется?
// Потому что useSelector следит за Redux state.


//  10
//  У нас уже есть в HeroesList: 
heroes
activeFilter
// Например: activeFilter = 'fire'
// и 
heroes = [
    { name: 'Первый герой', element: 'fire' },
    { name: 'Неизвестный герой', element: 'wind' },
    { name: 'Морской герой', element: 'water' }
]

// 1. Создаём новый массив
// уже есть
const elements = renderHeroesList(heroes);

// добавь: ф-цию фильтрации

const filteredHeroes = heroes.filter(hero => {
    console.log(
        'Проверяем героя:',
        hero.name,
        'его элемент:',
        hero.element,
        'активный фильтр:',
        activeFilter
    );

    if (activeFilter === 'all') {
        return true;
    }

    return hero.element === activeFilter;
});

// Самая важная строка:
hero.element === activeFilter

// Допустим:
hero.element = 'fire'
activeFilter = 'fire'
// Получаем
'fire' === 'fire' -> true
// Значит герой остаётся в новом массиве. filteredHeroes
// Проверим консоль


// 11
// Добавим ещё один лог, что бы проверить как работает  filteredHeroes при клике на фильтр
console.log('Отфильтрованные герои:', filteredHeroes);

// Чтобы сначала увидеть глазами в консоли, что .filter() работает правильно.

// 12
// делаем замену, было
const elements = renderHeroesList(heroes);
// стало
const elements = renderHeroesList(filteredHeroes);

// То есть теперь цепочка полностью замыкается:
Redux
  ↓
activeFilter = "fire"
  ↓
HeroesList
  ↓
heroes.filter(...)
  ↓
filteredHeroes
  ↓
renderHeroesList(filteredHeroes)
  ↓
экран

==============================================================================================
==============================================================================================

// Алтернативный вариант filteredHeroes

const filteredHeroes = (heroes) => {
    return heroes.filter(hero => {
        console.log('check hero', hero.name,
            '<br>his element:', hero.element
        )

        if (activeFilter === 'all') {
            return true;
        }

        return hero.element === activeFilter;
    })
}


console.log(filteredHeroes, '---- filtered heroes')
const elements = renderHeroesList(filteredHeroes(heroes));


==============================================================================================
==============================================================================================
==============================================================================================
==============================================================================================

// Код из урока, как у преподавателя. 

//  1
// Импортируем спиннер 
import Spinner from '../spinner/Spinner';


// 2
// Берем статус загрузки фильтра
const filtersLoadingStatus = useSelector(state => state.filtersLoadingStatus);

// 3
// Проверка статуса, если 'loading' - показать спиннер, 
// Если ошибка, то другое
 if (filtersLoadingStatus === "loading") {
    return <Spinner />;
} else if (filtersLoadingStatus === "error") {
    return <h5 className="text-center mt-5">Ошибка загрузки</h5>
}



/// 4
// Импорт библиотеки classnames, которая автоматически соберет классы
import classNames from 'classnames';


// 5
// Создадим ф-цию renderFilters
// Потому что туда удобно добавить дополнительные проверки.
// То есть функция занимается исключительно: «Возьми массив фильтров и преврати его в JSX».

const renderFilters = (arr) => {
    if (arr.length === 0) {
        return <h5 className="text-center mt-5">Фильтры не найдены</h5>
    }

    // Данные в json-файле я расширил классами и текстом
    return arr.map(({name, className, label}) => {

        // Используем библиотеку classnames и формируем классы динамически
        const btnClass = classNames('btn', className, {
            'active': name === activeFilter
        });
        
        return <button 
                    key={name} 
                    id={name} 
                    className={btnClass}
                    onClick={() => dispatch(filtersFetched(name))}
                    >{label}</button>
    })
}


/// 6
// результат работы ф-ции
const elements = renderFilters(filters);

// 7
// JSX
<div className="btn-group">
    {elements}
</div>




==============================================================================================
==============================================================================================
==============================================================================================
==============================================================================================
/// Весь код   HeroesFilters.js


import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { filtersFetched, filtersFetching, filtersFetchingError, filterChanged } from "../../actions";
import { useHttp } from "../../hooks/http.hook";
import classNames from 'classnames';

// 1
import Spinner from '../spinner/Spinner';

const HeroesFilters = () => {

    const { request } = useHttp();
    const dispatch = useDispatch();
    const filters = useSelector(state => state.filters)
    const activeFilter = useSelector(state => state.activeFilter);
    // 2
    const filtersLoadingStatus = useSelector(state => state.filtersLoadingStatus);
    useEffect(() => {
        dispatch(filtersFetching())
        request('http://localhost:3001/filters')
            .then(res => dispatch(filtersFetched(res)))
            .catch(() => dispatch(filtersFetchingError()))
    }, [])

    //3
    if (filtersLoadingStatus === "loading") {
        return <Spinner />;
    } else if (filtersLoadingStatus === "error") {
        return <h5 className="text-center mt-5">Ошибка загрузки</h5>
    }

    

    const renderFilters = (arr) => {
        if (arr.length === 0) {
            return <h5 className="text-center mt-5">Фильтры не найдены</h5>
        }

        // Данные в json-файле я расширил классами и текстом
        return arr.map(({ name, className, label }) => {

            // Используем библиотеку classnames и формируем классы динамически
            const btnClass = classNames('btn', className, {
                'active': name === activeFilter
            });

            return <button
                key={name}
                id={name}
                className={btnClass}
                onClick={() => dispatch(filterChanged(name))}
            >{label}</button>
        })
    }
    const elements = renderFilters(filters);
    return (
        <div className="card shadow-lg mt-4">
            <div className="card-body">
                <p className="card-text">Отфильтруйте героев по элементам</p>
                <div className="btn-group">

                    {
                        elements
                    }

                </div>
            </div>
        </div>
    )
}

export default HeroesFilters;






============================================================================================================================================================================================================
======================================================================================================
======================================================================================================

/// Наш код в итоге отличается от кода преподавателя. У него формирование фильтров, запрос к JSON происходит не 
// в файле HeroesAddForm.js а в HeroFilters.js

//  1
// Перенесем useEffect по получению фильтров из HeroesAddForm.js в HeroFilters.js

useEffect(() => {
        request('http://localhost:3001/filters/')
            .then(data => {
                // console.log('filters, ', data)
                dispatch(filtersFetched(data))
            })
    }, [])