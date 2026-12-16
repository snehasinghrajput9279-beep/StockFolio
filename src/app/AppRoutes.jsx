import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import RequireAuth from "../components/layout/RequireAuth";
import AllocationPage from "../pages/Basket/AllocationPage";
import BasketPage from "../pages/Basket/BasketPage";
import ConfirmationPage from "../pages/Basket/ConfirmationPage";
import ReviewPage from "../pages/Basket/ReviewPage";
import SelectStocksPage from "../pages/Basket/SelectStocksPage";
import ExplorePage from "../pages/Explore/ExplorePage";
import HomePage from "../pages/Home/HomePage";
import LoginPage from "../pages/Login/LoginPage";
import ProfilePage from "../pages/Profile/ProfilePage";
import StockDetailsPage from "../pages/StockDetails/StockDetailsPage";
import StocksPage from "../pages/Stocks/StocksPage";
import WelcomePage from "../pages/Welcome/WelcomePage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route path="/login" element={<LoginPage />} />

      <Route element={<RequireAuth />}>
        <Route element={<AppLayout />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/stocks" element={<StocksPage />} />
          <Route path="/stocks/:symbol" element={<StockDetailsPage />} />
          <Route path="/basket" element={<BasketPage />} />
          <Route path="/basket/select" element={<SelectStocksPage />} />
          <Route path="/basket/allocate" element={<AllocationPage />} />
          <Route path="/basket/review" element={<ReviewPage />} />
          <Route path="/basket/confirmation" element={<ConfirmationPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
