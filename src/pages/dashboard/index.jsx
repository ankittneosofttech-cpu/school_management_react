import Header from "../../components/header";
import './dashboard.css'

import { FaUserPlus } from "react-icons/fa";
import { FaSchool } from "react-icons/fa";
import { PiStudentBold } from "react-icons/pi";
import { useNavigate } from "react-router-dom";

const dashboardCards = [
    {
        id: 1,
        title: "Add other admins",
        description:
            "Create rich course content and coaching products for your students. When you give them a pricing plan, they'll appear on your site!",
        icon: <FaUserPlus />,
    },
    {
        id: 2,
        title: "Add classes",
        description:
            "Create rich course content and coaching products for your students. When you give them a pricing plan, they'll appear on your site!",
        icon: <FaSchool />,
    },
    {
        id: 3,
        title: "Add students",
        description:
            "Create rich course content and coaching products for your students. When you give them a pricing plan, they'll appear on your site!",
        icon: <PiStudentBold />,
    },
];

const Dashboard=()=>{

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");

        navigate("/", {
            replace: true,
        });
    };
    return(
        <div>
            <Header onLogout={handleLogout}/>
            <div className="dashboard">
                <h2>Welcome to your dashboard, Udemy school</h2>
                <h5>Uyo/school/@teachable.com</h5>

                <div className="dashboard-card-container">
                    {dashboardCards.map((item) => (
                        <div className="dashboard-card" key={item.id}>
                            <div className="card-icon">{item.icon}</div>
                            <div className="card-content">
                                <h4>{item.title}</h4>
                                <p>{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}


export default Dashboard;