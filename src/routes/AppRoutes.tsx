import { BrowserRouter, Routes, Route } from "react-router-dom";

import AppLayout from "@/layouts/AppLayout";

import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";

import Home from "@/pages/Home";
import Search from "@/pages/Search";
import Explore from "@/pages/Explore";
import Library from "@/pages/Library";
import LikedSongs from "@/pages/LikedSongs";
import RecentlyPlayed from "@/pages/RecentlyPlayed";
import Profile from "@/pages/Profile";
import Settings from "@/pages/Settings";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import AdminUsers from "@/pages/admin/AdminUsers";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public authentication pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Authenticated application */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route index element={<Home />} />
            <Route path="search" element={<Search />} />
            <Route path="explore" element={<Explore />} />
            <Route path="library" element={<Library />} />
            <Route path="liked-songs" element={<LikedSongs />} />
            <Route path="recently-played" element={<RecentlyPlayed />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />

            {/* Admin-only routes */}
            <Route element={<AdminRoute />}>
              <Route path="admin/users" element={<AdminUsers />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<div className="p-10">Page not found</div>} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
