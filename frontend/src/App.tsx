import { BrowserRouter, Route, Routes } from "react-router-dom";

import { ROUTES } from "@/config/constants";
import { AuthProvider } from "@/hooks/useAuth";
import { CareerSessionProvider } from "@/hooks/useCareerSession";
import { ThemeProvider } from "@/hooks/useTheme";
import { CareerExplorerPage } from "@/pages/CareerExplorerPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { HelpPage } from "@/pages/HelpPage";
import { LandingPage } from "@/pages/LandingPage";
import { LoginPage } from "@/pages/LoginPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { ProgressPage } from "@/pages/ProgressPage";
import { ProjectsPage } from "@/pages/ProjectsPage";
import { RegisterPage } from "@/pages/RegisterPage";
import { ResourcesPage } from "@/pages/ResourcesPage";
import { ResumeAnalysisPage } from "@/pages/ResumeAnalysisPage";
import { ResumeUploadPage } from "@/pages/ResumeUploadPage";
import { RoadmapPage } from "@/pages/RoadmapPage";
import { SettingsPage } from "@/pages/SettingsPage";
import { SkillGapPage } from "@/pages/SkillGapPage";

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CareerSessionProvider>
          <BrowserRouter>
          <Routes>
            <Route path={ROUTES.home} element={<LandingPage />} />
            <Route path={ROUTES.login} element={<LoginPage />} />
            <Route path={ROUTES.register} element={<RegisterPage />} />
            <Route path={ROUTES.dashboard} element={<DashboardPage />} />
            <Route path={ROUTES.upload} element={<ResumeUploadPage />} />
            <Route path={ROUTES.analysis} element={<ResumeAnalysisPage />} />
            <Route path={ROUTES.careers} element={<CareerExplorerPage />} />
            <Route path={ROUTES.skillGap} element={<SkillGapPage />} />
            <Route path={ROUTES.roadmap} element={<RoadmapPage />} />
            <Route path={ROUTES.projects} element={<ProjectsPage />} />
            <Route path={ROUTES.resources} element={<ResourcesPage />} />
            <Route path={ROUTES.progress} element={<ProgressPage />} />
            <Route path={ROUTES.profile} element={<ProfilePage />} />
            <Route path={ROUTES.settings} element={<SettingsPage />} />
            <Route path={ROUTES.help} element={<HelpPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </CareerSessionProvider>
    </AuthProvider>
  </ThemeProvider>
  );
}

export default App;
