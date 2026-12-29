import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Router, Switch } from "wouter";
import StaticOnlyPage from "./components/StaticOnlyPage";
import { STATIC_MODE } from "./lib/staticMode";
import ErrorBoundary from "./components/ErrorBoundary";
import ScrollMotion from "./components/ScrollMotion";
import { ThemeProvider } from "./contexts/ThemeContext";
import AdminAnnouncements from "./pages/AdminAnnouncements";
import AdminMembers from "./pages/AdminMembers";
import AdminPermissions from "./pages/AdminPermissions";
import AdminComments from "./pages/AdminComments";
import Account from "./pages/Account";
import MemberHome from "./pages/MemberHome";
import Home from "./pages/Home";
import News from "./pages/News";
import NewsDetail from "./pages/NewsDetail";
import NotFound from "./pages/NotFound";
import Rules from "./pages/Rules";
import Store from "./pages/Store";
import Guide from "./pages/Guide";
import Events from "./pages/Events";
import Gallery from "./pages/Gallery";
import Vote from "./pages/Vote";

function AppRoutes() {
  return <Switch><Route path="/" component={Home} /><Route path="/cuenta" component={Account} /><Route path="/mi-cuenta" component={MemberHome} /><Route path="/novedades" component={News} /><Route path="/novedades/:slug" component={NewsDetail} /><Route path="/normas" component={Rules} /><Route path="/tienda" component={Store} /><Route path="/guia" component={Guide} /><Route path="/eventos" component={Events} /><Route path="/galeria" component={Gallery} /><Route path="/admin/comentarios" component={STATIC_MODE ? StaticOnlyPage : AdminComments} /><Route path="/admin/permisos" component={STATIC_MODE ? StaticOnlyPage : AdminPermissions} /><Route path="/admin/miembros" component={STATIC_MODE ? StaticOnlyPage : AdminMembers} /><Route path="/admin" component={STATIC_MODE ? StaticOnlyPage : AdminAnnouncements} /><Route path="/votar" component={Vote} /><Route path="/404" component={NotFound} /><Route component={NotFound} /></Switch>;
}

export default function App() {
  const routerBase = import.meta.env.BASE_URL.replace(/\/+$/, "");
  return <ErrorBoundary><ThemeProvider defaultTheme="dark"><TooltipProvider><Toaster richColors position="top-right" /><ScrollMotion /><Router base={routerBase || undefined}><AppRoutes /></Router></TooltipProvider></ThemeProvider></ErrorBoundary>;
}
