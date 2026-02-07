import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

const Home = lazy(()=> import("./features/Pages/Home/Home"))
const About = lazy(()=> import("./features/Pages/About/About"))

import Layout from "./layout/DashboardLayout/Layout";
import Loading from "./shared/components/Loading";



function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>

        <Route element={<Layout />}>

          <Route path="/" element={<Home />} />
          <Route path="/users" element={<About />} />

        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
