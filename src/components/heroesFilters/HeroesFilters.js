import { useEffect } from "react";
import { useHttp } from "../../hooks/http.hook";
import { useDispatch, useSelector } from "react-redux";
// import { fetchFilters } from "../../actions";
import { fetchFilters } from "./filterSlice";
import { activeFilterChanged } from "./filterSlice";


const HeroesFilters = () => {
    const { filters } = useSelector(state => state.filters);
    const activeFilter = useSelector(state => state.activeFilter);

    // console.log(filters)
    const dispatch = useDispatch();
    const { request } = useHttp();

    useEffect(() => {
        dispatch(fetchFilters());
    }, [])

    const onFilterChanged = (filter) => {
        console.log('Push button ', filter)
        dispatch(activeFilterChanged(filter))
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
                                    className={`btn ${filter.className} ${activeFilter === filter.name} ? 'active': '`}
                                    onClick={() => onFilterChanged(filter.name)}
                                >{filter.label}</button>
                            )
                        })
                    }

                </div>
            </div>
        </div>
    )
}

export default HeroesFilters;