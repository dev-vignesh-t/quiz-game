import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showPassword: false,
    errorMsg: '',
    showError: false,
  }

  onSubmit = async e => {
    e.preventDefault()
    const {username, password} = this.state
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify({username, password}),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      const {history} = this.props
      history.replace('/')
    } else {
      this.setState({showError: true, errorMsg: data.error_msg})
    }
  }

  render() {
    const {username, password, showPassword, errorMsg, showError} = this.state
    const token = Cookies.get('jwt_token')
    if (token !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="login-bg">
        <div className="login-card">
          <img
            src="https://res.cloudinary.com/dyuv473hl/image/upload/v1774692396/Frame_8787_1_lxngpu.png"
            alt="login website logo"
            className="login-logo"
          />
          <h1 className="login-app-title">Quiz Game</h1>
          <form className="login-form" onSubmit={this.onSubmit}>
            <div className="input-group">
              <label htmlFor="username" className="input-label">
                USERNAME
              </label>
              <input
                id="username"
                type="text"
                className="login-input"
                value={username}
                placeholder="Enter username"
                onChange={e => this.setState({username: e.target.value})}
              />
            </div>
            <div className="input-group">
              <label htmlFor="password" className="input-label">
                PASSWORD
              </label>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                className="login-input"
                value={password}
                placeholder="Enter password"
                onChange={e => this.setState({password: e.target.value})}
              />
            </div>
            <div className="show-pw-row">
              <input
                id="showPw"
                type="checkbox"
                checked={showPassword}
                onChange={() =>
                  this.setState(prev => ({showPassword: !prev.showPassword}))
                }
              />
              <label htmlFor="showPw" className="show-pw-label">
                Show Password
              </label>
            </div>
            {showError && <p className="error-msg">*{errorMsg}</p>}
            <button type="submit" className="login-btn">
              Login
            </button>
          </form>
        </div>
      </div>
    )
  }
}

export default Login
