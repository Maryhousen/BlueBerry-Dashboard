import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

const Home = lazy(()=> import("./features/Pages/Home/Home"))
const Teachers = lazy(()=> import("./features/Pages/Teachers/Teachers"))
const Students = lazy(()=> import("./features/Pages/Students/Students"))
const Groups = lazy(()=> import("./features/Pages/Groups/Groups"))
const Subscriptions = lazy(()=> import("./features/Pages/Subscriptions/Subscriptions"))
const SubscriptionVerification = lazy(()=> import("./features/Pages/SubscriptionVerification/SubscriptionVerification"))
const Announcements = lazy(()=> import("./features/Pages/Announcements/Announcements"))
const Sessions = lazy(()=> import("./features/Pages/Sessions/Sessions"))
const Reports = lazy(()=> import("./features/Pages/Reports/Reports"))
const Settings = lazy(()=> import("./features/Pages/Settings/Settings"))

import Layout from "./layout/DashboardLayout/Layout";
import Loading from "./shared/components/Loading";



function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>

        <Route element={<Layout />}>

          <Route path="/" element={<Home />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/students" element={<Students />} />
          <Route path="/groups" element={<Groups />} />
          <Route path="/subscriptions" element={<Subscriptions />} />
          <Route path="/subscription-verification" element={<SubscriptionVerification />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/sessions" element={<Sessions />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />

        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
