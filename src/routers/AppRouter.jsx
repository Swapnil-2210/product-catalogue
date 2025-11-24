import { Route, Routes } from "react-router-dom";
import Login from "../pages/Login";
import Catalogue from "../pages/Catalogue";
import { Protected } from "./ProtectedRoutes";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="catalogue"
        element={
          <Protected>
            <Catalogue />
          </Protected>
        }
      />
    </Routes>
  );
};

export default AppRouter;
