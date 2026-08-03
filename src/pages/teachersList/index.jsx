import { useMemo, useState } from "react";

import "./teacherList.css";

import Header from "../../components/header";
import SearchBar from "../../components/SearchBar/SearchBar";
import DataTable from "../../components/DataTable/DataTable";
import Pagination from "../../components/Pagination/Pagination";

import { useGetUsersQuery, useGetAllUsersQuery } from "../../services/userApi";
import { exportToCSV } from "../../utils/exportCSV";
import { useNavigate } from "react-router-dom";

const LIMIT = 10;

function TeachersList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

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

          <div>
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
    exportToCSV(csvData, "Teachers");
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");

    navigate("/", {
      replace: true,
    });
  };

  const onSelectTeacher = (teacher)=>{
    navigate(`/teacherDetails`, {
      state: teacher,
    });
console.log("ddddddd",data)
  }


  return (
    <div className="teacher-page">
      <Header
        type="teacher"
        primaryButton="Add Teacher"
        secondaryButton="Export CSV"
        onSecondaryClick={handleExport}
        onLogout={handleLogout}
      />

      <div className="teacher-content">

        <SearchBar
          value={search}
          placeholder="Search teacher..."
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

    </div>
  );
}

export default TeachersList;