import { createBrowserRouter } from "react-router";
import { Dashboard } from "./pages/Dashboard";
import { Devices } from "./pages/Devices";
import { VoiceControl } from "./pages/VoiceControl";
import { Security } from "./pages/Security";
import { Alerts } from "./pages/Alerts";
import { Settings } from "./pages/Settings";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "devices", Component: Devices },
      { path: "voice", Component: VoiceControl },
      { path: "security", Component: Security },
      { path: "alerts", Component: Alerts },
      { path: "settings", Component: Settings },
    ],
  },
]);
