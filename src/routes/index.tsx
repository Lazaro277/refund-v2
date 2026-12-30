import { BrowserRouter } from "react-router";

import { AuthRoutes } from "./AuthRoutes";
import { Loading } from "../components/Loading";
import { ManagerRoutes } from "./ManagerRoutes";
import { EmployeeRoutes } from "./EmployeeRoutes";

const isLoading = false;

const session = {
  user: {
    role: "employee",
  },
};

export function Routes() {
  function Route() {
    switch (session?.user.role) {
      case "employee":
        return <EmployeeRoutes></EmployeeRoutes>;
      case "manager":
        return <ManagerRoutes></ManagerRoutes>;
      default:
        return <AuthRoutes></AuthRoutes>;
    }
  }

  if (isLoading) {
    return <Loading></Loading>;
  }

  return (
    <BrowserRouter>
      <Route></Route>
    </BrowserRouter>
  );
}
