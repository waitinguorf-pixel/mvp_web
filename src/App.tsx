import { LandingPage } from "@/pages/LandingPage";
import { BrowserRouter, Route, Routes } from "react-router";
import { OnboardingPage } from "@/pages/OnboardingPage";

export function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/onboard" element={<OnboardingPage />} />
      </Routes>
    </BrowserRouter>
  )
}

