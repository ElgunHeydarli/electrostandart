import "./index.scss";
import ReactDOM from "react-dom/client";
import { Provider } from "@/components/ui/provider";
import { RouterProvider } from "react-router";
import { router } from "./config/routes.tsx";

const root = document.getElementById("root")!;

ReactDOM.createRoot(root).render(
  <Provider>
    <RouterProvider router={router} />
  </Provider>
);
