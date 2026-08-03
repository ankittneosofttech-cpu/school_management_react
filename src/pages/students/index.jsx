import { useMemo, useState } from "react";

import "./student.css";

import Header from "../../components/header";
import SearchBar from "../../components/SearchBar/SearchBar";
import DataTable from "../../components/DataTable/DataTable";
import Pagination from "../../components/Pagination/Pagination";

import { useGetUsersQuery, useGetAllUsersQuery } from "../../services/userApi";
import { exportToCSV } from "../../utils/exportCSV";
import { useNavigate } from "react-router-dom";
import { FaCube, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const LIMIT = 10;



function StudentsList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [studentData, setStudentData] = useState('')



  const {
    data,
    isLoading,
    error,
  } = useGetUsersQuery({
    page,
    limit: LIMIT,
  });

  const { data: allUsersData } = useGetAllUsersQuery();

  const users = data?.users || [];

  const sameTeachers = [
    studentData.image,
    "https://randomuser.me/api/portraits/women/44.jpg",
    "https://randomuser.me/api/portraits/men/52.jpg",
    "https://randomuser.me/api/portraits/women/65.jpg",
    "https://randomuser.me/api/portraits/men/75.jpg",
  ];

  console.log("allUserDataallUserData", allUsersData)

  const filteredUsers = useMemo(() => {
    if (!search.trim()) return users;
    return users.filter((user) => {
      const fullName =
        `${user.firstName} ${user.lastName}`.toLowerCase();

      return (
        fullName.includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
      );
    });
  }, [users, search]);

  const columns = [
    {
      header: "Name",

      accessor: "name",

      render: (row) => (
        <div className="teacher">
          <img
            src={row.image}
            alt={row.firstName}
            className="teacher-image"
          />

          <div >
            <h4>
              {row.firstName} {row.lastName}
            </h4>

            <span>{row.username}</span>
          </div>
        </div>
      ),
    },

    {
      header: "Age",
      accessor: "age",
    },

    {
      header: "Email",
      accessor: "email",
    },

    {
      header: "Gender",
      accessor: "gender",
    },
  ];

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>Something went wrong...</h2>;
  }

  const handleExport = () => {
    const users = allUsersData?.users || [];
    const csvData = users.map((user) => ({
      Name: `${user.firstName} ${user.lastName}`,
      Age: user.age,
      Email: user.email,
      Gender: user.gender,
      Phone: user.phone,
    }));
    exportToCSV(csvData, "Student");
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");

    navigate("/", {
      replace: true,
    });
  };

  const onSelectTeacher = (studentData) => {
    setStudentData(studentData)
  }

  return (
    <div>
      <Header
        type="teacher"
        primaryButton="Add Student"
        secondaryButton="Export CSV"
        onSecondaryClick={handleExport}
        onLogout={handleLogout}
      />

      <div className="teacher-content">

        <div className={studentData?"student-page":""}>
          <div className="left-view">
            <SearchBar
              value={search}
              placeholder="Search student..."
              onChange={(e) => setSearch(e.target.value)}
            />
            <DataTable
              columns={columns}
              data={filteredUsers}
              onClickListItem={onSelectTeacher}
            />

            <Pagination
              currentPage={page}
              totalPages={Math.ceil((data?.total || 0) / LIMIT)}
              onPageChange={setPage}
            />
          </div>
          {studentData && (<div className="right-view">
            <img
              src={studentData.image}
              alt={studentData.firstName}
              className="studentImage"
            />
            <h2>
              {studentData.firstName} {studentData.lastName}
            </h2>
            <p className="teacher-role">
              {studentData.company?.title || "Teacher"}
            </p>
            <div className="icon-containers">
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
            <div className="about-view">

              <h3>About</h3>

              <p className="about_text">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Nulla mollit cupidatat irure. Laborum magna nulla duis
                ullamco cillum dolor. Voluptate exercitation incididunt
                aliquip deserunt reprehenderit elit laborum.
              </p>

              <div className="teacher-info">

                <div className="info-box">
                  <span>Age</span>
                  <h4>{studentData.age}</h4>
                </div>

                <div className="info-box">
                  <span>Gender</span>
                  <h4>{studentData.gender}</h4>
                </div>

              </div>

              <div className="same-people">

                <h4>People from the same class</h4>

                <div className="avatar_group">

                  {sameTeachers.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt=""
                      className="avatars"
                    />
                  ))}

                  <span className="more_text">+12 More</span>

                </div>

              </div>

            </div>
          </div>)}
          

        </div>


      </div>

    </div>
  );
}

export default StudentsList;