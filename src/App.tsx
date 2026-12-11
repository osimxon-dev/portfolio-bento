import { MotionConfig } from "framer-motion";
import { RouterProvider } from "react-router";
import { ToastProvider } from "./components/Toast";
import { router } from "./router";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>
    </MotionConfig>
  );
}
