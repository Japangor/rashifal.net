import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { HubPage } from "./pages/HubPage";
import { SignPage } from "./pages/SignPage";
import { RashiCalculatorPage } from "./pages/RashiCalculatorPage";
import { GuideArticlePage, GuideIndexPage } from "./pages/GuidePage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="rashifal/aaj-ka-rashifal" element={<HubPage kind="aaj" />} />
        <Route path="rashifal/kal-ka-rashifal" element={<HubPage kind="kal" />} />
        <Route path="rashifal/saptahik" element={<HubPage kind="saptahik" />} />
        <Route path="rashifal/:signId/kal" element={<SignPage periodSuffix="kal" />} />
        <Route path="rashifal/:signId/saptahik" element={<SignPage periodSuffix="saptahik" />} />
        <Route path="rashifal/:signId/prem" element={<SignPage periodSuffix="prem" />} />
        <Route path="rashifal/:signId/masik" element={<SignPage periodSuffix="masik" />} />
        <Route path="rashifal/:signId" element={<SignPage periodSuffix="" />} />
        <Route path="rashi-kaise-jane" element={<RashiCalculatorPage />} />
        <Route path="guide" element={<GuideIndexPage />} />
        <Route path="guide/:slug" element={<GuideArticlePage />} />
      </Route>
    </Routes>
  );
}