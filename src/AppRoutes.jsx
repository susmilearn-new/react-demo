import { Route, Routes } from "react-router-dom"
import MainLayout from "./layout/MainLayout"
import Home from "./pages/Home"
import UsersListing from "./pages/UsersListing"

const AppRoutes = () => {
    return (
        <>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route index element={<Home />} />
                    <Route path="users" element={<UsersListing />} />
                </Route>
            </Routes>
        </>
    )
}
export default AppRoutes