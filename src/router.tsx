import Home from "./pages/Home.tsx";
import ProjectPage from "./pages/ProjectPage.tsx";

const routes = [
  {
    pathname: "/",
    element: <Home />,
  },
  {
    pathname: `/projectPage/:id`,
    element: <ProjectPage />,
  },
];

export default routes;
