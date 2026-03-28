import Cookies from 'js-cookie'
import {withRouter, Link} from 'react-router-dom'
import './index.css'

const Header = props => {
  const onLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <nav className="header-nav">
      <Link to="/">
        <img
          src="https://res.cloudinary.com/dyuv473hl/image/upload/v1774692396/Frame_8787_1_lxngpu.png"
          alt="website logo"
          className="header-logo"
        />
      </Link>
      <button type="button" className="logout-btn" onClick={onLogout}>
        Logout
      </button>
    </nav>
  )
}

export default withRouter(Header)
