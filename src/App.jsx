import { Route, Routes } from "react-router-dom";
import "./App.css";
import Container from "./Component/Layout/Container/Container";
import HomePage from "./Pages/HomePage";




function App() {
  return (
    <>
      <div>
      <Container>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </Container>
      </div>
    </>
  );
}

export default App;
