import { Outlet } from "react-router-dom"
import { Header } from "../components/Header/Header"

export const MainLayout = () => {
    return (
    <>
    <Header/>
    {/*<img src="./src/assets/images/filamentos.jpg" alt="Filamentos de HoneyPot"/>*/}
    <div className="main-content">
        <Outlet/>
    </div>
    </>
    )
}