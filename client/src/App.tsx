import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import History from "@/pages/history";
import SavedLocations from "@/pages/saved";
import Profile from "@/pages/profile";
import BookRide from "@/pages/book";
import Tracking from "@/pages/tracking";
import { Home as HomeIcon, Clock, MapPin, User } from "lucide-react";

function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: HomeIcon },
    { path: "/history", label: "History", icon: Clock },
    { path: "/saved", label: "Saved", icon: MapPin },
    { path: "/profile", label: "Profile", icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t z-50 pb-safe">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          return (
            <a
              key={item.path}
              href={item.path}
              className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
              data-testid={`nav-${item.label.toLowerCase()}`}
            >
              <Icon className={`w-6 h-6 ${isActive ? "fill-current" : ""}`} />
              <span className="text-xs font-medium">{item.label}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}

function Router() {
  const [location] = useLocation();
  const hideNav = location === "/book" || location === "/tracking";

  return (
    <>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/history" component={History} />
        <Route path="/saved" component={SavedLocations} />
        <Route path="/profile" component={Profile} />
        <Route path="/book" component={BookRide} />
        <Route path="/tracking" component={Tracking} />
        <Route component={NotFound} />
      </Switch>
      {!hideNav && <BottomNav />}
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
