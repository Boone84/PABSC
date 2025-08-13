import { Outlet } from "react-router-dom";
import RootLayout from "./layouts/RootLayout.jsx";
import "./styles/App.css";

export default function App() {
  return (
    <RootLayout>
      <Outlet />
    </RootLayout>
  );
}
