import {Route, Switch, Redirect} from 'react-router-dom'
import Login from './components/Login'
import LogoutButton from './components/LogoutButton'
import Home from './components/Home'
import NotFound from './components/NotFound'
import About from './components/About'
import ProtectedRoute from './components/ProtectedRoute'

import './App.css'

const App = () => (
  <div className="div2">
    <Switch>
      <Route exact path="/login" component={Login} />
      <ProtectedRoute exact path="/logout" component={LogoutButton} />
      <ProtectedRoute exact path="/" component={Home} />
      <ProtectedRoute exact path="/about" component={About} />
      <Route path="/bad-path" component={NotFound} />
      <Redirect to="/bad-path" />
    </Switch>
  </div>
)

export default App
