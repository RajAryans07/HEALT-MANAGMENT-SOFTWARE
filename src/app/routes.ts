import { createBrowserRouter } from "react-router";
import Root from "./components/Root";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import DietPlan from "./pages/DietPlan";
import ExerciseRoutine from "./pages/ExerciseRoutine";
import MentalHealth from "./pages/MentalHealth";
import BMICalculator from "./pages/BMICalculator";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: SignUp },
      { path: "login", Component: Login },
      { path: "dashboard", Component: Dashboard },
      { path: "diet-plan", Component: DietPlan },
      { path: "exercise", Component: ExerciseRoutine },
      { path: "mental-health", Component: MentalHealth },
      { path: "bmi-calculator", Component: BMICalculator },
      { path: "*", Component: NotFound },
    ],
  },
]);
