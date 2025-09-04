import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

const PrivateRoute = ({ children }) => {
  const { isAuthenticated, token } = useSelector((state) => state.auth)
  
  return isAuthenticated && token ? children : <Navigate to="/login" />
}

export default PrivateRoute