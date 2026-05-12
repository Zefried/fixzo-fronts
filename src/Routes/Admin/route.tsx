import { Outlet } from "react-router-dom";
import { ProtectedRoute } from "../ProtectedRoutes";
import AdminPanel from "../../Pages/Panels/AdminPanel";
import { AddViewCategory } from "../../Test/Admin/Masters/Category/AddViewCategory";
import { AddViewSubcategory } from "../../Test/Admin/Masters/Category/AddViewSubCategory";
import { State } from "../../Test/Admin/LocationMaster/State/State";
import { District } from "../../Test/Admin/LocationMaster/Districts/District";
import { Blocks } from "../../Test/Admin/LocationMaster/Blocks/Block";
import { Departments } from "../../Test/Admin/LocationMaster/Departments";
import { ReleaseCommission } from "../../Test/Admin/Commission/ReleaseCommission";
import { SetCommission } from "../../Test/Admin/Commission/SetCommission";
import { City } from "../../Test/Admin/LocationGrouping/City";
import { SubLocality } from "../../Test/Admin/LocationGrouping/Sublocality";
import { Grouping } from "../../Test/Admin/LocationGrouping/Grouping";
import { ViewGroup } from "../../Test/Admin/LocationGrouping/ViewGroup";
import { ViewCategory } from "../../Test/Admin/Masters/Category/ViewCategory";
import { StateList } from "../../Test/Admin/LocationMaster/State/ShowStates";
import { DistrictList } from "../../Test/Admin/LocationMaster/Districts/ShowDistrict";


export const adminRoutes = [
  {
    element: <Outlet />, // no global restriction
    children: [
      {
        path: "admin", // this becomes dashboard home for admin users
        element: (
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminPanel />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard/category",
        element: (
          <ProtectedRoute allowedRoles={['admin', 'subadmin']}>
            <AddViewCategory />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard/view-category",
        element: (
          <ProtectedRoute allowedRoles={['admin', 'subadmin']}>
            <ViewCategory />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard/sub-category",
        element: (
          <ProtectedRoute allowedRoles={['admin', 'subadmin']}>
            <AddViewSubcategory />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard/state/create",
        element: (
          <ProtectedRoute allowedRoles={['admin', 'subadmin']}>
            <State />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard/states",
        element: (
          <ProtectedRoute allowedRoles={['admin', 'subadmin']}>
            <StateList />
          </ProtectedRoute>
        ),
      },
       {
        path: "/dashboard/districts/create",
        element: (
          <ProtectedRoute allowedRoles={['admin', 'subadmin']}>
            <District />
          </ProtectedRoute>
        ),
      },
        {
        path: "/dashboard/districts",
        element: (
          <ProtectedRoute allowedRoles={['admin', 'subadmin']}>
            <DistrictList />
          </ProtectedRoute>
        ),
      },
       {
        path: "/dashboard/blocks",
        element: (
          <ProtectedRoute allowedRoles={['admin', 'subadmin']}>
            <Blocks />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard/departments",
        element: (
          <ProtectedRoute allowedRoles={['admin', 'subadmin']}>
            <Departments />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard/set-commission",
        element: (
          <ProtectedRoute allowedRoles={['admin', 'subadmin']}>
            <SetCommission />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard/release-commission",
        element: (
          <ProtectedRoute allowedRoles={['admin', 'subadmin']}>
            <ReleaseCommission />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard/city",
        element: (
          <ProtectedRoute allowedRoles={['admin', 'subadmin']}>
            <City />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard/sublocality",
        element: (
          <ProtectedRoute allowedRoles={['admin', 'subadmin']}>
            <SubLocality />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard/grouping",
        element: (
          <ProtectedRoute allowedRoles={['admin', 'subadmin']}>
            <Grouping />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard/view-group",
        element: (
          <ProtectedRoute allowedRoles={['admin', 'subadmin']}>
            <ViewGroup />
          </ProtectedRoute>
        ),
      },
    ],
  },
];