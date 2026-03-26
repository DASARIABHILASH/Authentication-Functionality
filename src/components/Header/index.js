// Write your JS code here
import {Link} from 'react-router-dom'

import './index.css'

const Header = () => (
  <ul className="ul">
    <Link to="/">
      <li className="li">Home</li>
    </Link>
    <Link to="/about">
      <li className="li">About</li>
    </Link>
  </ul>
)
export default Header
