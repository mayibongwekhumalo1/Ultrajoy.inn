import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { Search } from "./pages/Search";
import { ProviderProfile } from "./pages/ProviderProfile";
import { Booking } from "./pages/Booking";
import { ProviderDashboard } from "./pages/ProviderDashboard";
import { GuidesHub } from "./pages/GuidesHub";
import { GuideProfile } from "./pages/GuideProfile";
import { GuideCreate } from "./pages/GuideCreate";
import { GuideLogin } from "./pages/GuideLogin";
import { GuideDashboardLayout } from "./pages/GuideDashboardLayout";
import { GuideDashboard } from "./pages/GuideDashboard";
import { GuideBookings } from "./pages/GuideBookings";
import { GuideMessages } from "./pages/GuideMessages";
import { GuideReviews } from "./pages/GuideReviews";
import { GuideContent } from "./pages/GuideContent";
import { GuideProfileSettings } from "./pages/GuideProfileSettings";
import { GuideEarnings } from "./pages/GuideEarnings";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "search", Component: Search },
      { path: "provider/:id", Component: ProviderProfile },
      { path: "booking/:id", Component: Booking },
      { path: "dashboard", Component: ProviderDashboard },
      { path: "guides", Component: GuidesHub },
      { path: "guides/:id", Component: GuideProfile },
      { path: "guides/create", Component: GuideCreate },
      { path: "*", Component: NotFound },
    ],
  },
  {
    path: "/guide-login",
    Component: GuideLogin,
  },
  {
    path: "/guide-dashboard",
    Component: GuideDashboardLayout,
    children: [
      { index: true, Component: GuideDashboard },
      { path: "bookings", Component: GuideBookings },
      { path: "messages", Component: GuideMessages },
      { path: "reviews", Component: GuideReviews },
      { path: "content", Component: GuideContent },
      { path: "profile", Component: GuideProfileSettings },
      { path: "earnings", Component: GuideEarnings },
    ],
  },
]);