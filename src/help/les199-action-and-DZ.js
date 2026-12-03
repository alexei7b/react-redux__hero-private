 const store = createStore(
   reducer, /* preloadedState, */
+  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()  // эту часть необходимо добавить в index.js
 

 // Далее F5 в браузере
// DevTools позволяет отслеживать и работать с хранилищем
// Слева действия. Справа изменения значений



// Скачиваем проект.  Через CMD 
//  Устанавливаем версии совместимые React 
// Устанавливаем npm i 

// Через cmd. Win + R
// Заходим в диск D - D:
// Выбираем папку куда скачать, заходим туда
// Шаг 4. Клонируем репозиторий без всех файлов. Что произойдет: Git создаст папку: JS_task_answers
git clone --filter=blob:none --no-checkout https://github.com/yankovalenko94/JS_task_answers.git
// Шаг 5. Зайти внутрь репозитория
cd JS_task_answers
// Шаг 6. Включаем режим выборочной загрузки
git sparse-checkout init --cone
// Шаг 7. Указываем нужную папку
git sparse-checkout set React_Redux_step_28
// git sparse-checkout set React_Redux_step_28
// Шаг 8. Скачиваем файлы
git checkout master


========================================================================================================
// Фиксим ошибки старого кода:
npm install
// У нас нету node_modules   - пока ничего не делаем
// Удаляем файл package-lock.json
Remove-Item package-lock.json
// 3. Теперь устанавливаем зависимости
npm install --legacy-peer-deps
// появляется node_modules и package-lock.json
npm start  // будут ошибки Cannot find module 'ajv/dist/compile/codegen'
// Это классический конфликт версий пакетов ajv и ajv-keywords. Часто встречается со старыми проектами на react-scripts 5.
// ✅ npm start работает
// ✅ concurrently работает
// ✅ json-server работает на http://localhost:3001
// ❌ упал только react-scripts

// Останавливаем сервер
// Шаг 2. Установи совместимые версии ajv
npm install ajv@8 ajv-keywords@5 --save-dev --legacy-peer-deps
// запускаем сервер

========================================================================================================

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
    return <HeroesListItem key={id} {...props} onDelete={() => console.log('error')} />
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

 const onDelete = (id) => {
        console.log('Удаляем ', id)
    }

// передадим просп для каждого элемента, Ты замыкаешь id внутри функции:
return arr.map(({ id, ...props }) => {
    return <HeroesListItem key={id} {...props} onDelete={() => onItemDelete(id)} />
})

// Когда HeroesListItem вызывает: onDelete()
// функция уже знает, какой id был у конкретного элемента.
// То есть для каждого героя создаётся своя функция:
Герой 1 → onDelete={() => onItemDelete(1)}
Герой 2 → onDelete={() => onItemDelete(2)}
Герой 3 → onDelete={() => onItemDelete(3)}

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


// 
case 'HERO_DELETE':
  return {
      ...state,
      heroes: state.heroes.filter(hero => hero.id !== action.payload)
  }


// 4
// В HeroesList вызвать dispatch. Предварительно 
// У тебя уже есть
const dispatch = useDispatch();

// Нужно сделать функцию:

const onDelete = (id) => {
    dispatch(...);
}

// Что именно отправить в dispatch — зависит от action, который ты создашь.
// импортируем heroDelete
import { heroesFetching, heroesFetched, heroesFetchingError, heroDelete } from '../../actions';

// вызвать dispatch
 const onDelete = (id) => {
        // console.log('Удаляем ', id)
        dispatch(heroDelete(id))
    }

----------------------------------------------------------------------------------------------------------------
----------------------------------------------------------------------------------------------------------------

case 'HERO_DELETE': {
    const index = state.heroes.findIndex(
        hero => hero.id === action.payload
    );

    const before = state.heroes.slice(0, index);
    const after = state.heroes.slice(index + 1);

    const newArr = [...before, ...after];

    return {
        ...state,
        heroes: newArr
    };
}
-----------------------------------------------------------------------------------------------------------------
-----------------------------------------------------------------------------------------------------------------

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

// 💡 Кстати, видно, что ты уже начинаешь понимать поток данных в Redux.
// Единственное, что пока еще немного путает — откуда reducer берет данные.

// Запомни простое правило:

// из прошлого состояния → state
// из действия → action

// Reducer не знает ни про компоненты, ни про локальные переменные вроде heroes или id. 
// Всё, чем он располагает, — это только state и action. Это один из ключевых принципов Redux.
----------------------------------------------------------------------------------------------------------------
// 6
// Усложненная задача: // Удаление идет и с json файла при помощи метода DELETE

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
 const onDelete = (id) => {
        // console.log('Удаляем ', id)
        dispatch(heroDelete(id))
    }

// Стало
const onDelete = (id) => {
    request(
        `http://localhost:3001/heroes/${id}`,
        'DELETE'
    )
    .then(() => dispatch(heroDelete(id)));
}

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