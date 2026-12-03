// Да, здесь уже существенная разница в архитектуре, а не просто разный стиль кода.
// Твой вариант и вариант преподавателя решают одну задачу, но фильтрация хранится в разных местах.
// 1. У тебя filteredHeroes вычисляется в компоненте
// Ты хранишь в Redux:

heroes
activeFilter

// А потом в HeroesList самостоятельно вычисляешь:

const filteredHeroes = (heroes) => {
    return heroes.filter(hero => {
        if (activeFilter === 'all') {
            return true;
        }

        return hero.element === activeFilter;
    });
};



const elements = renderHeroesList(filteredHeroes(heroes));

// Получается:
-----------------------------------------------------------------------------
Redux
 ├── heroes
 └── activeFilter
        ↓
   HeroesList
        ↓
 filteredHeroes(heroes)
        ↓
   отфильтрованный массив
        ↓
 renderHeroesList()
-----------------------------------------------------------------------------
// Это абсолютно нормальный подход.
-----------------------------------------------------------------------------
// 2. У преподавателя filteredHeroes хранится в Redux
// Посмотри на initialState:

const initialState = {
    heroes: [],
    ...
    activeFilter: 'all',
    filteredHeroes: []
}

// То есть у него Redux хранит два массива:

heroes
filteredHeroes

// Например:

heroes: [
    Batman,
    Superman,
    Hulk,
    Thor
]

filteredHeroes: [
    Superman,
    Thor
]

// если выбран определённый фильтр.
// А компонент HeroesList теперь вообще не должен знать, как фильтровать героев.
// Он просто получает:

const filteredHeroes = useSelector(state => state.filteredHeroes);

и отображает:

renderHeroesList(filteredHeroes)

// 3. Где у преподавателя происходит фильтрация?
// Вот здесь:

case 'ACTIVE_FILTER_CHANGED':
    return {
        ...state,
        activeFilter: action.payload,
        filteredHeroes: action.payload === 'all'
            ? state.heroes
            : state.heroes.filter(
                item => item.element === action.payload
            )
    }

// Когда пользователь нажимает:

Огонь

// происходит:

click
 ↓
dispatch(activeFilterChanged('fire'))
 ↓
reducer
 ↓
activeFilter = 'fire'
 ↓
filteredHeroes = heroes.filter(...)
 ↓
React получает новый Redux state
 ↓
HeroesList отображает filteredHeroes


// 4. А у тебя происходит немного иначе
// У тебя:

click
 ↓
dispatch(filterChanged('fire'))
 ↓
Redux меняет activeFilter
 ↓
HeroesList перерисовывается
 ↓
filteredHeroes(heroes)
 ↓
heroes.filter(...)
 ↓
список

// То есть фильтрация происходит при каждом рендере HeroesList.
// У преподавателя:

click
 ↓
dispatch
 ↓
reducer делает фильтрацию
 ↓
filteredHeroes уже готов
 ↓
HeroesList просто отображает его

// 5. Зачем преподаватель хранит filteredHeroes?
// Основная причина становится видна вот здесь:

case 'HERO_CREATED':

// Предположим, сейчас выбран фильтр:

Огонь

// и у тебя:

heroes = [
    fireHero,
    waterHero
]

// Следовательно:

filteredHeroes = [
    fireHero
]

// Теперь создаём нового героя:

newHero = {
    name: 'Новый герой',
    element: 'fire'
}

// Преподаватель делает:

let newCreatedHeroList = [...state.heroes, action.payload];

// Получает:

newCreatedHeroList = [
    fireHero,
    waterHero,
    newFireHero
]

// А потом сразу обновляет filteredHeroes:

filteredHeroes: state.activeFilter === 'all'
    ? newCreatedHeroList
    : newCreatedHeroList.filter(
        item => item.element === state.activeFilter
    )

Получается:

heroes
    ↓
[fire, water, newFire]

activeFilter = fire
    ↓
filteredHeroes
    ↓
[fire, newFire]

// И новый герой сразу появляется в текущем фильтре.

// 6. То же самое при удалении
// Вот это:

case 'HERO_DELETED':
    const newHeroList = state.heroes.filter(
        item => item.id !== action.payload
    );

// создаёт новый полный список.
// А потом:

filteredHeroes: state.activeFilter === 'all'
    ? newHeroList
    : newHeroList.filter(
        item => item.element === state.activeFilter
    )

// То есть Redux поддерживает оба массива синхронными.

// 7. Вот здесь и есть главная идея урока
// Преподаватель показывает концепцию:
// Если данные используются несколькими компонентами или от них зависит состояние приложения,
//  можно хранить производные данные в Redux.
// У него:

state = {
    heroes,
    activeFilter,
    filteredHeroes
}

// У тебя:

state = {
    heroes,
    activeFilter
}

// и:

filteredHeroes

// вычисляется непосредственно перед отображением.

// 8. Какой вариант лучше?
// В данном конкретном случае я бы сказал: твой вариант проще и логически чище.
// Потому что filteredHeroes — это производное значение.
// У тебя есть:

heroes
activeFilter

// и из них всегда можно получить:

filteredHeroes

// То есть нет необходимости хранить третий кусок состояния.
// Можно представить:

heroes + activeFilter
        ↓
   filteredHeroes

// Если хранить все три:

heroes
activeFilter
filteredHeroes

// возникает необходимость следить, чтобы:

heroes
    ↕
filteredHeroes

// всегда соответствовали друг другу.
// Именно поэтому в Redux часто стараются не хранить данные, которые можно легко вычислить из существующего state.

// 9. Но почему преподаватель так сделал?
// Он сам прямо написал в коде:

// ЭТО МОЖНО СДЕЛАТЬ И ПО ДРУГОМУ
// Я специально показываю вариант с действиями тут, но более правильный вариант
// будет показан в следующем уроке

// То есть преподаватель сам говорит, что это промежуточный вариант.
// Скорее всего, дальше он покажет selectors / reselect или другой способ вычисления производных данных.
// Именно поэтому не стоит воспринимать:

filteredHeroes: []

как единственно правильную архитектуру.

10. И ещё важное отличие — у тебя HeroesList отвечает за две вещи

У тебя:

const filteredHeroes = (heroes) => {
    ...
}

HeroesList:

получает данные;
решает, какие данные показывать.

У преподавателя HeroesList условно отвечает только за:

получить уже подготовленные данные
        ↓
отрендерить

Это разделение ответственности.

Если совсем коротко

Твой подход:

Redux:
heroes + activeFilter

HeroesList:
filteredHeroes = heroes.filter(...)

Подход преподавателя:

Redux:
heroes + activeFilter + filteredHeroes

Reducer:
filteredHeroes = heroes.filter(...)

Твой вариант не неправильный. Более того, с точки зрения нормального управления состоянием он часто предпочтительнее, 
потому что filteredHeroes можно вычислить из heroes и activeFilter, не дублируя данные в Redux.

И отдельно обрати внимание: преподавательский filteredHeroes усложняет HERO_CREATED и HERO_DELETED именно потому, 
что теперь при каждом изменении heroes нужно вручную не забыть обновить ещё и filteredHeroes. 
Это цена хранения производного состояния.