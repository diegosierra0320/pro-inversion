import { Navigate, Route, Routes } from 'react-router-dom'
import Saving from '../pages/user/Saving';
import Credits from '../pages/user/Credits';
import AccessRoutes from './AccessRoutes';


function PrivateRoutes() {
    
    return (
      <div>
        <Routes>
          <Route path='/saving' element={<AccessRoutes><Saving /></AccessRoutes>} />
          <Route path='/credits' element={<AccessRoutes><Credits /></AccessRoutes>} />
        </Routes>
      </div>
    )
  }

export default PrivateRoutes