import { Route, Routes } from "react-router";

const App = () => {
  return (
    <Routes>
      <Route
        index
        element={
          <a href="/new" target="new">
            New page
          </a>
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
