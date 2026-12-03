import { useEffect } from "react";
import { useHttp } from "../../hooks/http.hook";
import { useDispatch, useSelector } from "react-redux";
import { filterChanged, filtersFetching, filtersFetched, filtersFetchingError } from "../../actions";
// Задача для этого компонента:
// Фильтры должны формироваться на основании загруженных данных
// Фильтры должны отображать только нужных героев при выборе
// Активный фильтр имеет класс active
// Изменять json-файл для удобства МОЖНО!
// Представьте, что вы попросили бэкенд-разработчика об этом

const HeroesFilters = () => {
    const filters = useSelector(state => state.filters);
    const activeFilter = useSelector(state => state.activeFilter);

    // console.log(filtersLoadingStatus)
    const dispatch = useDispatch();
    const { request } = useHttp();

    useEffect(() => {
        dispatch(filtersFetching())
        request('http://localhost:3001/filters/')
            .then(data => {
                dispatch(filtersFetched(data))
            })
            .catch(() => dispatch(filtersFetchingError()))
    }, [])

    const onFilterChanged = (filter) => {
        console.log('Push button ', filter)
        dispatch(filterChanged(filter))
    }

    return (
        <div className="card shadow-lg mt-4">
            <div className="card-body">
                <p className="card-text">Отфильтруйте героев по элементам</p>
                <div className="btn-group">
                    {
                        filters.map(filter => {
                            // console.log('filter', filter.name, 'active', activeFilter === filter.name);

                            return (
                                <button
                                    key={filter.name}
                                    // className="btn btn-outline-dark active"
                                    className={`btn ${filter.className} ${activeFilter === filter.name} ? 'active': '`}
                                    onClick={() => onFilterChanged(filter.name)}
                                >{filter.label}</button>
                            )
                        })
                    }
                    {/* <button className="btn btn-outline-dark active" onClick={() => dispatch(filterChanged('all'))}>Все</button>
                    <button className="btn btn-danger" onClick={() => onFilterChanged('fire')}>Огонь</button>
                    <button className="btn btn-primary">Вода</button>
                    <button className="btn btn-success">Ветер</button>
                    <button className="btn btn-secondary">Земля</button> */}
                </div>
            </div>
        </div>
    )
}

export default HeroesFilters;