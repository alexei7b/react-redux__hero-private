import { createStore, combineReducers, compose, applyMiddleware } from 'redux';
import { thunk as ReduxThunk } from 'redux-thunk';
import heroes from '../reducers/heroes';
import filters from '../reducers/filters';
// import reducer from '../reducers';


const stringMiddleware = () => (next) => (action) => {
    if (typeof action === 'string') {
        return next({
            type: action
        })
    }
    return next(action)
}

const store = createStore(
    combineReducers({ heroes, filters }),
    compose(
        applyMiddleware(ReduxThunk, stringMiddleware),
        window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
    )
);

// const store = createStore(combineReducers({ heroes, filters }), compose(
//     enhancer,
//     window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
// ));

export default store;
