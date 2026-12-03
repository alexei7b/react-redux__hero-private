// добавить функционал для фильтров, такой же как и для героев.
// Используем Thunk, делаем обработку внутри actions

    // actions -> index.js

export const fetchFilters = (request) => (dispatch) => {
    dispatch(filtersFetching());
    request("http://localhost:3001/filters")
        .then(data => dispatch(filtersFetched(data)))
        .catch(() => dispatch(filtersFetchingError()))
}


// 
// HeroesFilters.js

import { fetchFilters, activeFilterChanged } from '../../actions';

// далее используем fetchFilters

// было
useEffect(() => {
        dispatch(filtersFetching());
        request("http://localhost:3001/filters")
            .then(data => dispatch(filtersFetched(data)))
            .catch(() => dispatch(filtersFetchingError()))
    }, []);

// стало

 useEffect(() => {
        dispatch(fetchFilters(request));

        // eslint-disable-next-line
    }, []);
