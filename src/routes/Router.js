import React, { lazy } from 'react';
import { Navigate } from 'react-router-dom';
import Loadable from '../layouts/full/shared/loadable/Loadable';
// import PdfViewer from 'src/views/view_metting_page/components/PdfViewer';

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
const ResetPassword = Loadable(lazy(() => import('../views/authentication/ResetPassword')));
const MeetingPage = Loadable(lazy(() => import('../views/meeting_page/MeetingPage')));
const Dashboard = Loadable(lazy(() => import('../views/dashboard/Dashboard')))
const MeetingList = Loadable(lazy(() => import('../views/admins/meeting-list/MeetingList')));
const MOMList = Loadable(lazy(() => import('../views/staffs/MomUpload')));
const MeetingCreate = Loadable(lazy(() => import('../views/admins/meeting-list/MeetingCreate')));
const MeetingFile = Loadable(lazy(() => import('../views/admins/meeting-file/MeetingFile')));
const StaffDashboard = Loadable(lazy(() => import('../views/staffs/dashboard/StaffDashboard')))
const StaffMeetingList = Loadable(lazy(() => import('../views/staffs/staff_meeting-list/StaffMeetingList')));
const StaffMeetingCreate = Loadable(lazy(() => import('../views/staffs/staff_meeting-list/StaffMeetingCreate')));
const ViewMeetingFile = Loadable(lazy(() => import('../views/view_metting_page/ViewMeetingFile')));
const ViewMOMFile = Loadable(lazy(() => import('../views/view_metting_page/ViewMOMFile')));
const ViewHomeMeetingFile = Loadable(lazy(() => import('../views/view_metting_page/ViewMeetingPage')));
const StaffList = Loadable(lazy(() => import('../views/admins/StaffCrud/StaffList')));
const StaffCreate =  Loadable(lazy(() => import('../views/admins/StaffCrud/StaffCreate')));
const MeetingEdit =  Loadable(lazy(() => import('../views/admins/meeting-list/MeetingEdit')));
const PdfViewer =  Loadable(lazy(() => import('../views/view_metting_page/components/PdfViewers')));
const StaffMeetingFile = Loadable(lazy(()=>import('../views/staffs/staff_meeting-file/StaffMeetingFile')))
const StaffMeetingFileEdit = Loadable(lazy(()=>import('../views/staffs/staff_meeting-file/StaffMeetingFileEdit')))
const ViewMeeting = Loadable(lazy(()=>import('../views/ViewMeeting')))
const Router = [

  {
    path: '/',
    element: <HeaderLayout />,
    children: [
      { path: '/', element: <Navigate to="/meeting_pages" /> },
      // { path: '/', element: <Navigate to="/dashboard" /> },

       { path: '/ViewMeeting', element: <ViewMeeting /> },
     
      { path: '/reset_password', element: <ResetPassword /> },
      { path: '/meeting_pages', exact: true, element: <MeetingPage /> },
      { path: '/view_file', exact: true, element: <ViewMeetingFile /> },
      { path: '/view_mom', exact: true, element: <ViewMOMFile /> },
      { path: '/slide', exact: true, element: <PdfViewer /> },
      { path: '/boardroom_view', exact: true, element: <ViewHomeMeetingFile /> },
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
     
      { path: 'admin/dashboard', exact: true, element: <Dashboard /> },
      { path: 'admin/sample-page', exact: true, element: <SamplePage /> },
      { path: 'admin/meeting_list', exact: true, element: <MeetingList /> },
       { path: 'admin/mom_list', exact: true, element: <MOMList /> },
      { path: 'admin/staff_list', exact: true, element: <StaffList /> },
      { path: 'admin/staff_create', exact: true, element: <StaffCreate /> },
      { path: 'admin/meeting_create', exact: true, element: <MeetingCreate /> },
      { path: 'admin/meeting_edit/:id', exact: true, element: <MeetingEdit /> },
      { path: 'admin/meeting_file', exact: true, element: <MeetingFile /> },
      { path: 'admin/icons', exact: true, element: <Icons /> },
      { path: 'admin/ui/typography', exact: true, element: <TypographyPage /> },
      { path: 'admin/ui/shadow', exact: true, element: <Shadow /> },
      { path: '*', element: <Navigate to="/auth/404" /> },
    ],
  },

  {
    path: '/',
    element: <StaffLayout />,
    children: [
     
      { path: '/staff_dashboard', exact: true, element: <StaffDashboard /> },
      { path: '/staff_meeting_file', exact: true, element: <StaffMeetingFile /> },
      { path: '/staff_meeting_file_edit:id', exact: true, element: <StaffMeetingFileEdit /> },
      { path: '/staff_meeting_list', exact: true, element: <StaffMeetingList /> },
      { path: '/staff_meeting_create', exact: true, element: <StaffMeetingCreate /> },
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
