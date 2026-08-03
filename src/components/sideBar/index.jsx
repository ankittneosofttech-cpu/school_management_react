import "./Sidebar.css";
import { NavLink } from "react-router-dom";

import { MdDashboard } from "react-icons/md";
import { PiChalkboardTeacherFill } from "react-icons/pi";
import { PiStudentFill } from "react-icons/pi";
import { FaMoneyBillWave } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import { FaClipboardList } from "react-icons/fa";
import logo from "../../assets/logo.png";

function Sidebar() {
    const menus = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: <MdDashboard />,
        },
        {
            name: "Teachers",
            path: "/teachers",
            icon: <PiChalkboardTeacherFill />,
        },
        {
            name: "Students",
            path: "/students",
            icon: <PiStudentFill />,
        },
        {
            name: "Billing",
            path: "/billing",
            icon: <FaMoneyBillWave />,
        },
        {
            name: "Settings",
            path: "/settings",
            icon: <IoSettingsSharp />,
        },
        {
            name: "Exams",
            path: "/exams",
            icon: <FaClipboardList />,
        },
    ];

    return (
        <div className="sidebar">
            <div className="logo">
                <img src={logo}  className="logo-image" />
                <h4>Udemy Inter. school</h4>
            </div>

            <div className="menu-list">
                {menus.map((menu) => (
                    <NavLink
                        key={menu.path}
                        to={menu.path}
                        className={({ isActive }) =>
                            isActive ? "menu active" : "menu"
                        }
                    >
                        <span className="menu-icon">{menu.icon}</span>
                        <span>{menu.name}</span>
                    </NavLink>
                ))}
            </div>
        </div>
    );
}

export default Sidebar;