import { Route, Routes } from "react-router-dom";
import routes from "./router.tsx";

function App() {
  return (
    <div>
      <Routes>
        {routes.map((item, index) => (
          <Route key={index} path={item.pathname} element={item.element} />
        ))}
      </Routes>
    </div>
  );
}

export default App;
