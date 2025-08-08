import {
  createBrowserRouter,
} from "react-router";
import RootLayout from "../pages/layouts/RootLayout";
import Home from "../pages/Home/Home";
import Register from "../pages/Register/Register";
import SignIn from "../pages/SignIn/SignIn";
import JobDetails from "../pages/JobDetails/JobDetails";
import PrrivateRoute from "../routes/PrrivateRoute";
import JobApply from "../pages/JobApply/JobApply";
import MyApplication from "../pages/MyApplication/MyApplication";
import AddJobs from "../pages/AddJobs/AddJobs";
import MyPostedJobs from "../pages/MyPostedJobs/MyPostedJobs";
import ViewApplications from "../pages/ViewApplications/ViewApplications";


const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
        {
            index: true,
            Component: Home
        },
        {
          path: "/register",
          Component: Register
        },
        {
          path: "/signIn",
          Component: SignIn
        },
        {
          path: "/jobs/:id",
          Component: JobDetails,
          loader: ({params}) => fetch(`https://career-code-server-self.vercel.app/jobs/${params.id}`)
        },
        {
          path: "/jobApply/:id",
          element:<PrrivateRoute>
            <JobApply></JobApply>
          </PrrivateRoute>,
        },
        {
          path: "/myApplications",
          element:<PrrivateRoute>
            <MyApplication></MyApplication>
          </PrrivateRoute>,
        },  
        {
          path: "/addJob",
          element:<PrrivateRoute>
            <AddJobs></AddJobs>
          </PrrivateRoute>,
        },  
        {
          path: "/myPostedJobs",
          element:<PrrivateRoute>
            <MyPostedJobs></MyPostedJobs>
          </PrrivateRoute>,
        },  
        {
          path: "/applications/:job_id",
          element:<PrrivateRoute>
            <ViewApplications></ViewApplications>
          </PrrivateRoute>,
          loader: ({params}) => fetch(`https://career-code-server-self.vercel.app/applications/job/${params.job_id}`)
        },  
    ]
  },
]);

export default router;