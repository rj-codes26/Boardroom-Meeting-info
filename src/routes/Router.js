import React, { lazy } from 'react';
import { Navigate } from 'react-router-dom';
import Loadable from '../layouts/full/shared/loadable/Loadable';

/* ***Layouts**** */
const FullLayout = Loadable(lazy(() => import('../layouts/full/FullLayout')));
const StaffLayout = Loadable(lazy(() => import('../layouts/full copy/FullLayout')));

const BlankLayout = Loadable(lazy(() => import('../layouts/blank/BlankLayout')));
const HeaderLayout = Loadable(lazy(() => import('../layouts/headers/HeaderLayout')));

/* ****Pages***** */
const SamplePage = Loadable(lazy(() => import('../views/sample-page/SamplePage')))
const Icons = Loadable(lazy(() => import('../views/icons/Icons')))
const TypographyPage = Loadable(lazy(() => import('../views/utilities/TypographyPage')))
const Shadow = Loadable(lazy(() => import('../views/utilities/Shadow')))
const Error = Loadable(lazy(() => import('../views/authentication/Error')));
const Register = Loadable(lazy(() => import('../views/authentication/Register')));
const Login = Loadable(lazy(() => import('../views/authentication/Login')));
const MettingPage = Loadable(lazy(() => import('../views/metting_page/MettingPage')));
const Dashboard = Loadable(lazy(() => import('../views/dashboard/Dashboard')))
const MettingList = Loadable(lazy(() => import('../views/metting-list/MettingList')));
const MettingCreate = Loadable(lazy(() => import('../views/metting-list/MettingCreate')));
const MettingFile = Loadable(lazy(() => import('../views/metting-file/MettingFile')));
const StaffDashboard = Loadable(lazy(() => import('../views/staffs/dashboard/StaffDashboard')))
const StaffMettingList = Loadable(lazy(() => import('../views/staffs/staff_metting-list/StaffMettingList')));
const StaffMettingCreate = Loadable(lazy(() => import('../views/staffs/staff_metting-list/StaffMettingCreate')));
const ViewMettingFile = Loadable(lazy(() => import('../views/view_metting_page/ViewMettingFile')));
const ViewHomeMettingFile = Loadable(lazy(() => import('../views/view_metting_page/ViewMettingPage')));
const StaffList = Loadable(lazy(() => import('../views/StaffCrud/StaffList')));
const StaffCreate =  Loadable(lazy(() => import('../views/StaffCrud/StaffCreate')));
const MettingEdit =  Loadable(lazy(() => import('../views/metting-list/MettingEdit')));
const Router = [

  {
    path: '/',
    element: <HeaderLayout />,
    children: [
      { path: '/', element: <Navigate to="/metting_pages" /> },
      // { path: '/', element: <Navigate to="/dashboard" /> },
      { path: '/metting_pages', exact: true, element: <MettingPage /> },
      { path: '/view_file', exact: true, element: <ViewMettingFile /> },
      { path: '/boardroom_view', exact: true, element: <ViewHomeMettingFile /> },
      { path: '404', element: <Error /> },
      { path: '/auth/register', element: <Register /> },
      { path: '/auth/login', element: <Login /> },
      { path: '*', element: <Navigate to="/auth/404" /> },
    ],
  },
  {
    path: '/',
    element: <FullLayout />,
    children: [
     
      { path: '/dashboard', exact: true, element: <Dashboard /> },
      { path: '/sample-page', exact: true, element: <SamplePage /> },
      { path: '/metting_list', exact: true, element: <MettingList /> },
      { path: '/staff_list', exact: true, element: <StaffList /> },
      { path: '/staff_create', exact: true, element: <StaffCreate /> },
      { path: '/metting_create', exact: true, element: <MettingCreate /> },
      { path: '/meetign_edit/:id', exact: true, element: <MettingEdit /> },
      { path: '/metting_file', exact: true, element: <MettingFile /> },
      { path: '/icons', exact: true, element: <Icons /> },
      { path: '/ui/typography', exact: true, element: <TypographyPage /> },
      { path: '/ui/shadow', exact: true, element: <Shadow /> },
      { path: '*', element: <Navigate to="/auth/404" /> },
    ],
  },

  {
    path: '/',
    element: <StaffLayout />,
    children: [
     
      { path: '/staff_dashboard', exact: true, element: <StaffDashboard /> },
      { path: '/staff_metting_list', exact: true, element: <StaffMettingList /> },
      { path: '/staff_metting_create', exact: true, element: <StaffMettingCreate /> },
      { path: '*', element: <Navigate to="/auth/404" /> },
    ],
  },
  {
    path: '/auth',
    element: <BlankLayout />,
    children: [
      
     
    ],
  },
];

export default Router;
