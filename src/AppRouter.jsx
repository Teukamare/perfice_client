import React from 'react';
import {Routes, Route} from 'react-router-dom';
import {authRoutes, unAuthRoutes, publicRoutes} from './routes';
import ProtectedRoute from './components/system/ProtectedRoute';
import AvoidAuth from './components/system/AvoidAuth';


const AppRouter = () => {
    return (
        <Routes>
            {authRoutes.map(({path, element}) =>
                <Route key={path} path={path} element={<ProtectedRoute>{element}</ProtectedRoute>} />
            )}

            {unAuthRoutes.map(({path, element}) => 
                <Route key={path} path={path} element={<AvoidAuth>{element}</AvoidAuth>} />
            )}
            
            {publicRoutes.map(({path, element}) =>
                <Route key={path} path={path} element={element} />
            )}
        </Routes>
    );
}

export default AppRouter;