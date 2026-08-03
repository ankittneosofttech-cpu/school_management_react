import "./teacherDetails.css";
import { useLocation } from "react-router-dom";
import { FaEnvelope, FaPhoneAlt, FaCube } from "react-icons/fa";
import Header from "../../components/header";
import SearchBar from "../../components/SearchBar/SearchBar";

function TeacherDetails(route) {
  console.log("routerouteroute", route)
  const { state: teacher } = useLocation();

  if (!teacher) {
    return <h2>Teacher not found</h2>;
  }

  const sameTeachers = [
    teacher.image,
    "https://randomuser.me/api/portraits/women/44.jpg",
    "https://randomuser.me/api/portraits/men/52.jpg",
    "https://randomuser.me/api/portraits/women/65.jpg",
    "https://randomuser.me/api/portraits/men/75.jpg",
  ];

  return (
    <>
    <Header
        type="teacher"
        primaryButton="Add Teacher"
        secondaryButton="Export CSV"
        // onSecondaryClick={handleExport}
        // onLogout={handleLogout}
      />

      <SearchBar
        // value={search}
        placeholder="Search teacher..."
        // onChange={(e) => setSearch(e.target.value)}
      />
    
   
    <div className="teacher-details-container">

      <div className="teacher-card">

        {/* Left Side */}

        <div className="left-section">
          <img
            src={teacher.image}
            alt={teacher.firstName}
            className="teacher-image"
          />

          <h2>
            {teacher.firstName} {teacher.lastName}
          </h2>

          <p className="teacher-role">
            {teacher.company?.title || "Teacher"}
          </p>

          <div className="icon-container">

            <button>
              <FaCube />
            </button>

            <button>
              <FaPhoneAlt />
            </button>

            <button>
              <FaEnvelope />
            </button>

          </div>

        </div>

        {/* Right Side */}

        <div className="right-section">

          <h3>About</h3>

          <p className="about-text">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Nulla mollit cupidatat irure. Laborum magna nulla duis
            ullamco cillum dolor. Voluptate exercitation incididunt
            aliquip deserunt reprehenderit elit laborum.
          </p>

          <div className="teacher-info">

            <div className="info-box">
              <span>Age</span>
              <h4>{teacher.age}</h4>
            </div>

            <div className="info-box">
              <span>Gender</span>
              <h4>{teacher.gender}</h4>
            </div>

          </div>

          <div className="same-teachers">

            <h4>Teachers from the same class</h4>

            <div className="avatar-group">

              {sameTeachers.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt=""
                  className="avatar"
                />
              ))}

              <span className="more-text">+12 More</span>

            </div>

          </div>

        </div>

      </div>

    </div>
    </>
  );
}

export default TeacherDetails;