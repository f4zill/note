import { Routes, Route } from "react-router-dom";
import DashboardPage from "../pages/dashboard";
import UnderstandPage from "../pages/understandpage";
import ReviewPage from "../pages/reviewpage";
import LibraryPage from "../pages/librarypage";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/understand" element={<UnderstandPage />} />
      <Route path="/review" element={<ReviewPage />} />
      <Route path="/library" element={<LibraryPage />} />
    </Routes>
  );
}
