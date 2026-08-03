import { Outlet } from "react-router-dom";
import Sidebar from "../../components/sideBar/index";
import Header from "../../components/header/index";
import "./DashboardLayout.css";


function DashboardLayout() {
    return (
        <div className="layout">
            <Sidebar />
            <div className="main">
                {/* <Header /> */}
                <div className="page-content">
                    <Outlet />
                </div>
            </div>

        </div>
    );
}

export default DashboardLayout;