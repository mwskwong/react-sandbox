import { Route, Routes } from "react-router";

const App = () => {
  return (
    <Routes>
      <Route
        index
        element={
          <button
            onClick={() => window.open("/new", "new", "width=400,height=300")}
          >
            New page
          </button>
        }
      />
      <Route
        path="/new"
        element={
          <button onClick={() => window.close()}>Close current tab</button>
        }
      />
    </Routes>
  );
};

export default App;
