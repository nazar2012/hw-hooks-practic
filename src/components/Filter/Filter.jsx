import style from "./Filter.module.css"

function Filter({ filter, setFilter }) {
    return (
        <input className={style.inputf} type="text" value={filter} onChange={(e) => setFilter(e.target.value)}/>
    )
}

export default Filter