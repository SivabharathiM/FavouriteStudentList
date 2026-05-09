import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Favourite Student App</h2>

      <div>
        <Link to="/">Student List</Link>

        <Link to="/favourites">
          Favourite Students
        </Link>
      </div>
    </nav>
  )
}

export default Navbar