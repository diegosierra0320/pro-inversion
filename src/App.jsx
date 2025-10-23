import './App.css'
import PublicRoutes from './routes/PublicRoutes'
import PrivateRoutes from './routes/PrivateRoutes'

function App() {

  return (
    <div>
      <PublicRoutes />
      <PrivateRoutes />
    </div>
  )
}

export default App
