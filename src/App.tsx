import { Route, Routes, useLocation } from "react-router-dom";
import { GoogleAnalytics } from "./components/GoogleAnalytics";
import { Layout } from "./components/Layout";
import { DefaultLocaleOutlet, LocaleOutlet } from "./components/LocaleOutlet";
import { HomePage } from "./pages/HomePage";
import { HubPage } from "./pages/HubPage";
import { SignPage } from "./pages/SignPage";
import { RashiCalculatorPage } from "./pages/RashiCalculatorPage";
import { GuideArticlePage, GuideIndexPage } from "./pages/GuidePage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { KundliPage } from "./pages/KundliPage";
import { SignKahaniPage } from "./pages/SignKahaniPage";
import { SignDinankPage } from "./pages/SignDinankPage";
import { AppLandingPage, AppsIndexPage } from "./pages/AppsPage";
import { AstroChatPage } from "./pages/AstroChatPage";
import { PanchangNowPage } from "./pages/PanchangNowPage";
import { ToolsHubPage } from "./pages/ToolsHubPage";
import { MatchPage } from "./pages/MatchPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { DEFAULT_LOCALE } from "./i18n/catalog";
import { localeFromPathname } from "./i18n/context";
import { isKnownPath } from "./lib/knownPath";

function localizedRoutes() {
  return (
    <>
      <Route index element={<HomePage />} />
      <Route path="rashifal/aaj-ka-rashifal" element={<HubPage kind="aaj" />} />
      <Route path="rashifal/kal-ka-rashifal" element={<HubPage kind="kal" />} />
      <Route path="rashifal/saptahik" element={<HubPage kind="saptahik" />} />
      <Route path="kundli" element={<KundliPage />} />
      <Route path="tools" element={<ToolsHubPage />} />
      <Route path="ai-jyotish" element={<AstroChatPage />} />
      <Route path="panchang" element={<PanchangNowPage />} />
      <Route path="match" element={<MatchPage />} />
      <Route path="rashifal/:signId/kahani" element={<SignKahaniPage />} />
      <Route path="rashifal/:signId/dinank/:date" element={<SignDinankPage />} />
      <Route path="rashifal/:signId/kal" element={<SignPage periodSuffix="kal" />} />
      <Route path="rashifal/:signId/saptahik" element={<SignPage periodSuffix="saptahik" />} />
      <Route path="rashifal/:signId/prem" element={<SignPage periodSuffix="prem" />} />
      <Route path="rashifal/:signId/masik" element={<SignPage periodSuffix="masik" />} />
      <Route path="rashifal/:signId" element={<SignPage periodSuffix="" />} />
      <Route path="rashi-kaise-jane" element={<RashiCalculatorPage />} />
      <Route path="guide" element={<GuideIndexPage />} />
      <Route path="guide/:slug" element={<GuideArticlePage />} />
      <Route path="privacy" element={<PrivacyPage />} />
      <Route path="apps" element={<AppsIndexPage />} />
      <Route path="apps/:slug" element={<AppLandingPage />} />
    </>
  );
}

export default function App() {
  const { pathname } = useLocation();
  if (!isKnownPath(pathname)) {
    const isDefault = localeFromPathname(pathname) === DEFAULT_LOCALE;
    return (
      <Routes>
        <Route path={isDefault ? undefined : ":locale"} element={isDefault ? <DefaultLocaleOutlet /> : <LocaleOutlet />}>
          <Route element={<Layout />}>
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>
      </Routes>
    );
  }
  return (
    <>
      <GoogleAnalytics />
      <Routes>
      <Route element={<DefaultLocaleOutlet />}>
        <Route element={<Layout />}>{localizedRoutes()}</Route>
      </Route>
      <Route path=":locale" element={<LocaleOutlet />}>
        <Route element={<Layout />}>{localizedRoutes()}</Route>
      </Route>
      </Routes>
    </>
  );
}