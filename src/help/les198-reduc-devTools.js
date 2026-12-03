 const store = createStore(
   reducer, /* preloadedState, */
+  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()  // эту часть необходимо добавить в index.js
 

 // Далее F5 в браузере
// DevTools позволяет отслеживать и работать с хранилищем
// Слева действия. Справа изменения значений