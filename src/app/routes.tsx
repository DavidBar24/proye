import { createBrowserRouter, Navigate } from "react-router";
import { Root } from "./components/Root";
import { Dashboard } from "./components/Dashboard";
import { Clients } from "./components/Clients";
import { Pipeline } from "./components/Pipeline";
import { Analytics } from "./components/Analytics";
import { Activities } from "./components/Activities";
import { BillingDetail } from "./components/BillingDetail";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      {
        path: "clients",
        children: [
          { index: true, Component: Clients },
          // Redirige la URL antigua /clients/billing
          {
            path: "billing",
            Component: () => <Navigate to="/clients" replace />,
          },
          { path: ":clientId/billing", Component: BillingDetail },
        ],
      },
      { path: "pipeline", Component: Pipeline },
      { path: "analytics", Component: Analytics },
      { path: "activities", Component: Activities },
      { path: "*", Component: NotFound },
    ],
  },
]);
