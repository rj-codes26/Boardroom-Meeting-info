import { Outlet } from "react-router-dom";
import Header from './header/Header';

const HeaderLayout = () => (
  <>
  <Header/>
    <Outlet />
  </>
);

export default HeaderLayout;
