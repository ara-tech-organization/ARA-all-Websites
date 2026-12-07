import { Link } from 'react-router-dom'
import './Breadcrumb.css'

function Breadcrumb({ l2, l2To, current, tone = 'light' }) {
  return (
    <nav className={`breadcrumb${tone === 'dark' ? ' breadcrumb--dark' : ''}`} aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      <svg className="breadcrumb__chevron" role="presentation" aria-hidden="true">
        <use href={`${import.meta.env.BASE_URL}icons.svg#chevron-right-icon`}></use>
      </svg>
      {l2 && (
        <>
          <Link to={l2To}>{l2}</Link>
          <svg className="breadcrumb__chevron" role="presentation" aria-hidden="true">
            <use href={`${import.meta.env.BASE_URL}icons.svg#chevron-right-icon`}></use>
          </svg>
        </>
      )}
      <span aria-current="page">{current}</span>
    </nav>
  )
}

export default Breadcrumb
