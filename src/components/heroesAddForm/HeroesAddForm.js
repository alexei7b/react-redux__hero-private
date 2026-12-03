import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import { useHttp } from "../../hooks/http.hook";
import { useDispatch, useSelector } from "react-redux";
import { heroCreate } from "../heroesList/heroesSlice";
import { useCreateHeroMutation } from "../api/apiSlice";


const HeroesAddForm = () => {
    const [heroName, setHeroName] = useState('');
    const [heroDescription, setHeroDescription] = useState('');
    const [heroElement, setHeroElement] = useState('fire');
    const { filters, filtersLoadingStatus } = useSelector(state => state.filters)

    console.log(filters, ' -- filters')
    console.log(filtersLoadingStatus, '--- filterLoadingStatus')



    const [createHero, { isLoading }] = useCreateHeroMutation();


    const onSubmitHandler = (e) => {
        e.preventDefault();

        const newHero = {
            id: uuidv4(),
            name: heroName,
            description: heroDescription,
            element: heroElement
        }
        createHero(newHero).unwrap();

        setHeroName('');
        setHeroDescription('');
        setHeroElement('');
    }

    const renderFilters = (filters, status) => {

        if (status === 'loading') {
            console.log('Filters still loading ...');
            return (
                <option>
                    Filters loading ...
                </option>
            )
        }
        if (status === 'error') {
            console.log('Filters still loading ...');
            return (
                <option>
                    Filters error ...
                </option>
            )
        }

        // console.log(filters)
        // console.log(filters.filter(filter => filter.name !== 'all'))
        if (filters && filters.length > 0) {

            return filters
                .filter(filter => filter.name !== "all")
                .map(filter => {
                    // console.log(filter)
                    return (
                        <option key={filter.name} value={filter.name}>
                            {filter.label}
                        </option>
                    )
                })
        }
    }

    return (
        <form className="border p-4 shadow-lg rounded" onSubmit={onSubmitHandler}>
            <div className="mb-3">
                <label htmlFor="name" className="form-label fs-4">Имя нового героя</label>
                <input
                    required
                    type="text"
                    name="name"
                    className="form-control"
                    id="name"
                    value={heroName}
                    onChange={(e) => setHeroName(e.target.value)}
                    placeholder="Как меня зовут?" />
            </div>

            <div className="mb-3">
                <label htmlFor="text" className="form-label fs-4">Описание</label>
                <textarea
                    required
                    name="text"
                    className="form-control"
                    id="text"
                    placeholder="Что я умею?"
                    value={heroDescription}
                    onChange={(e) => setHeroDescription(e.target.value)}
                    style={{ "height": '130px' }} />
            </div>

            <div className="mb-3">
                <label htmlFor="element" className="form-label">Выбрать элемент героя</label>
                <select
                    required
                    className="form-select"
                    id="element"
                    name="element"
                    value={heroElement}
                    onChange={(e) => setHeroElement(e.target.value)}
                >
                    {
                        renderFilters(filters, filtersLoadingStatus)
                        // filters
                        //     .filter(filter => filter.name !== "all")
                        //     .map(filter => {
                        //         return (
                        //             <option key={filter.name} value={filter.name}>{filter.label}</option>
                        //         )
                        //     })
                    }
                    {/* <option >Я владею элементом...</option>
                    <option value="fire">Огонь</option>
                    <option value="water">Вода</option>
                    <option value="wind">Ветер</option>
                    <option value="earth">Земля</option> */}
                </select>
            </div>

            <button type="submit" className="btn btn-primary">Создать</button>
        </form>
    )
}

export default HeroesAddForm;