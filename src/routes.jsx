import consts from "./utils/consts";
import MePage from "./pages/MePage";
import LoginPage from "./pages/LoginPage";
import RegPage from "./pages/RegPage";
import UserPage from "./pages/UserPage";
import NotFoundPage from "./pages/NotFoundPage";
import LogoutPage from "./pages/LogoutPage";
import Terms from "./pages/Terms";
import Intro from "./pages/Intro";

export const authRoutes = [
    {
        path: consts.ME_ROUTE,
        element: <MePage />
    },
];

export const unAuthRoutes = [
    {
        path: consts.LOGIN_ROUTE,
        element: <LoginPage />
    },
    {
        path: consts.REGISTER_ROUTE,
        element: <RegPage />
    }
];

export const publicRoutes = [
    {
        path: consts.LOGOUT_ROUTE,
        element: <LogoutPage />
    },
    {
        path: consts.TERMS,
        element: <Terms />
    },
    {
        path: consts.PUBLIC_PAGES_URL,
        element: <UserPage />
    },
    {
        path: '/',
        element: <Intro />
    },
    {
        path: '*',
        element: <NotFoundPage />
    }
];