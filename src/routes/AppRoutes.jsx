import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginScreen from "../pages/login/index";
import RegisterScreen from "../pages/register/index";
import SetPasswordScreen from "../pages/setPassword/index";
import Dashboard from "../pages/dashboard/index"

import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import DashboardLayout from "../layouts/DashboardLayout/DashboardLayout";
import TeachersList from "../pages/teachersList/index";
import StudentsList from "../pages/students/index";
import TeacherDetails from "../pages/teacherDetail/index";


function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        <PublicRoute>
                            <LoginScreen />
                        </PublicRoute>
                    }
                />
                <Route
                    path="/register"
                    element={
                        <PublicRoute>
                            <RegisterScreen />
                        </PublicRoute>
                    }
                />
                <Route
                    path="/SetPasswordScreen"
                    element={
                        <PublicRoute>
                            <SetPasswordScreen />
                        </PublicRoute>
                    }
                />

                <Route element={<DashboardLayout />}>

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/teachers"
                        element={<TeachersList />}
                    />

                    <Route 
                        path="/students"
                        element={<StudentsList />}
                        />

                    <Route
                        path="/teacherDetails"
                        element={
                            <ProtectedRoute>
                                <TeacherDetails />
                            </ProtectedRoute>
                        }
                    />

                    </Route>
               
               

            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;