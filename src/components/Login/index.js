// Write your JS code here
import {Component} from 'react'
import {Redirect, withRouter} from 'react-router-dom'
import './index.css'
import Cookies from 'js-cookie'

class Login extends Component {
  log = JwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', JwtToken, {expires: 30})
    history.replace('/')
  }

  submit = async event => {
    event.preventDefault()

    const userDetails = {username: 'rahul', password: 'rahul@2021'}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      this.log(data.jwt_token)
    }
  }

  render() {
    const k = Cookies.get('jwt_token')
    if (k !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div>
        <h1>Please login</h1>
        <button onClick={this.submit}>Login with Sample Creds</button>
      </div>
    )
  }
}
export default withRouter(Login)
