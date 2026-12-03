// Добавление гороя.

//  Это одна из главных фишек RTK Query — данные кэшируются.
// RTK Query может взять данные из уже существующего кэша, вместо того чтобы бессмысленно делать новый запрос.

// Важное отличие от твоего старого createAsyncThunk
// Раньше ты сам хранил: и сам управлял загрузкой.
Redux state
   ↓
heroes: [...]

// С RTK Query:
API
 ↓
RTK Query
 ↓
cache
 ↓
компоненты


// RTK Query сам управляет:
// кэшем;
// загрузкой;
// ошибками;
// повторными запросами;
// подписками компонентов на данные;
// временем жизни данных в кэше.


// И ещё важный момент
// Кэш не означает:
// «Один раз загрузил и теперь навсегда».
// RTK Query знает, сколько компонентов сейчас используют конкретный запрос,
//  и имеет настройки вроде keepUnusedDataFor, которые определяют, сколько хранить неиспользуемые данные.

// Поэтому правильное определение:
// RTK Query — это не просто способ сделать HTTP-запрос. 
// Это система управления server state с кэшированием данных.


=========================================================================================================================
=========================================================================================================================
// Добавление гороя.

// 1
// Делаем ф-ционал, добавление персонажа
// Добавляем еще один endpoint - createHero : builder.mutation({
// apiSlice.js 
// было 
export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001/' }),
    endpoints: builder => ({
        getHeroes: builder.query({
            query: () => '/heroes'
        }),
        
    })
})

// стало
export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001/' }),
    endpoints: builder => ({
        getHeroes: builder.query({
            query: () => '/heroes'
        }),
        createHero : builder.mutation({
            
        })
    })
})

// Сейчас ты переходишь от query для получения данных к mutation для изменения данных
// createHero : builder.mutation 
// «Я хочу изменить данные на сервере — создать героя».


// 2
// Здесь ты описываешь mutation, которая будет отправлять нового героя на сервер.
createHero : builder.mutation({
        query : hero =>({
            url: '/heroes',
            method : 'POST',
            body : hero
        })
    })


=========================================================================================================================
=========================================================================================================================
// 1. createHero Это название endpoint. Из него RTK Query потом создаст хук: useCreateHeroMutation
// 2. builder.mutation - «Это endpoint, который изменяет данные на сервере».

// Условно:
query       → получить
mutation    → изменить
// 3. query: hero =>  Здесь hero — это аргумент, который ты передашь при вызове mutation.
// 4. url Куда отправлять запрос. У тебя baseUrl:  baseUrl: 'http://localhost:3001/'  
// Поэтому полный адрес получится: http://localhost:3001/heroes
// 5. method - Говорим серверу: «Я хочу создать новую запись».
// 6. body  -  Это данные нового героя, которые отправятся серверу.
// Вся конструкция целиком
createHero(newHero)
       ↓
hero = newHero
       ↓
query(hero)
       ↓
{
    url: '/heroes',
    method: 'POST',
    body: hero
}
       ↓
POST http://localhost:3001/heroes
       ↓
сервер создаёт героя
// То есть builder.mutation описывает, какой HTTP-запрос нужно сделать,
// а createHero(newHero) запускает этот запрос с конкретными данными.

=========================================================================================================================
=========================================================================================================================

// 3
// После того как ты описал mutation в apiSlice, RTK Query автоматически создаёт для него React-хук.
// Вытаскиваем его
export const { useGetHeroesQuery, useCreateHeroMutation } = apiSlice;

// 4
// Создание персонажа происходит в HeroesAddForm.js
// импорт хука
import { useCreateHeroMutation } from '../../api/apiSlice';


// 5
// Создадим переменные при вызове useCreateHeroMutation 
const [] = useCreateHeroMutation();

// - вернет массив из 2х данных:
// 1 - ф-ция которая будет вызывать мутацию
// 2 - объект с данными о сотоянии запроса (isLoading, isFatching и т.д.)

 const [createHero, { isLoading }] = useCreateHeroMutation();


 // 6
 // Запустим  createHero вместо request
 // было
 request("http://localhost:3001/heroes", "POST", JSON.stringify(newHero))
    .then(res => console.log(res, 'Отправка успешна'))
    .then(dispatch(heroCreated(newHero)))
    .catch(err => console.log(err));


// стало
createHero() 

// и что нужно это передать нового героя (как аргумент), котрый конструируется выше
createHero(newHero);

// 7
// добавим unwrap() Нужен, чтобы получить обычный результат mutation как Promise и нормально работать с try/catch.
createHero(newHero).unwrap();
-------------------------------------------------------------------------------------------------------------------------
// Что происходит без unwrap()? RTK Query возвращает специальный результат mutation, содержащий информацию о запросе:
result
├── data
├── error
├── ...
// То есть это не совсем тот объект, который вернул твой сервер.

// С unwrap() Ты говоришь: «Дай мне непосредственно результат успешного запроса,
// а если запрос завершился ошибкой — выбрось ошибку».
// Получается:
createHero(newHero)
        ↓
   RTK Query
        ↓
    POST /heroes
        ↓
   ┌────┴────┐
 успех       ошибка
   ↓           ↓
unwrap()     unwrap()
   ↓           ↓
data        throw error
   ↓           ↓
try         catch

// Главное определение: unwrap() превращает результат RTK Query mutation в обычный Promise-результат:
// при успехе ты получаешь data, при ошибке — получаешь throw, который можно поймать через catch.
------------------------------------------------------------------------------------------------------------


//////////////////////////////////////////////////////////////
// Проверим в браузере. Добавим героя. Данные отправятя, но герой не добавится на страницу
// После отправки должно появится - api/executeMutation/fulfilled 
// А вот данные которые были отправлены (это как пример)
status(pin):'pending' => 'fulfilled'
data(pin):{id:'5f3d0314-49cd-4909-9096-0…nt:'fire'}
fulfilledTimeStamp(pin):1787753562115


// Почему не добавился персонаж?
// Потому что у нас нет механизма, связывающего запрос на добавление персонажа с обновлением state. 
// (по сути у нас нету и state)
// Потому что после запроса на добавление персонажа не произошло обновление данных в кэше getHeroes.


// 8
// Нужно создать механизм, чтобы после успешной mutation (например, добавления персонажа)
// автоматически выполнялся повторный запрос на получение данных (getHeroes).

// Мы можем указать связь между endpoints при помощи тегов.
// При помощи тегов мы можем связать endpoints между собой и указать RTK Query,
//  какие данные нужно обновить после выполнения mutation.

// apiSlice.js
// Создадим еще одно свойство. tagTypes (это типы наших тегов)
export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001/' }),
    tagTypes: ['Heroes'],   // 
    endpoints: builder => ({
        getHeroes: builder.query({
            query: () => '/heroes',
            providesTags: ['Heroes']
        }),

// tagTypes — это список типов тегов, которые вообще разрешено использовать внутри данного apiSlice.
// Ты как бы говоришь RTK Query:
// «В этом API у меня существует тип тега Heroes. Я собираюсь использовать его для связи запросов».

// Зачем это нужно? Дальше ты можешь использовать Heroes в endpoints.
// Получение:
getHeroes: builder.query({
    query: () => '/heroes',
    providesTags: ['Heroes']
})

// 9
// Добавление:
createHero: builder.mutation({
    query: hero => ({
        url: '/heroes',
        method: 'POST',
        body: hero
    }),
    invalidatesTags: ['Heroes']
})



////// Весь код 

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001/' }),
    tagTypes: ['Heroes'],                                 // 1   
    endpoints: builder => ({
        getHeroes: builder.query({
            query: () => '/heroes',
            providesTags: ['Heroes']                      // 2   
        }),
        createHero : builder.mutation({
            query : hero =>({
                url: '/heroes',
                method : 'POST',
                body : hero
            }),
            invalidatesTags: ['Heroes']                   // 3
        })

    })
})


// 1 - какие метки сущ. в api . Какие типы тегов существуют в нашем API.
// 2 - Говорим, что данные, полученные этим query, связаны с тегом Heroes. 
// 3 - и в мутации мы говорим, если мы мутировали эти данные, то по какой метке мы должны получить эти актуальные данные
// 3 - Говорим, что после выполнения этой mutation данные, связанные с тегом Heroes,
//  считаются устаревшими. RTK Query автоматически обновит соответствующий query


//////////////////////////////////////////////////////////////
// Проверим в браузере. Добавим героя. Герой должен быть добавлен
// Действия можно посмотреть в Redux Tool