import {Link} from 'react-router-dom'
import './index.css'

const NotFound = () => (
  <div className="notfound-page">
    <img
      src="https://assets.ccbp.in/frontend/react-js/quiz-game-error-img.png"
      alt="not found"
      className="notfound-img"
    />
    <h1 className="notfound-title">Page Not Found</h1>
    <p className="notfound-para">
      We are sorry, the page you requested could not be found
    </p>
    <Link to="/">
      <button type="button" className="notfound-btn">
        Go to Home
      </button>
    </Link>
  </div>
)

export default NotFound
