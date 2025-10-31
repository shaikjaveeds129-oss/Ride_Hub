import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Navigation, ArrowRight, Clock, Star } from "lucide-react";
import { PriceComparisonSheet } from "@/components/price-comparison-sheet";

export default function Home() {
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [showPrices, setShowPrices] = useState(false);

  const handleSearchRides = () => {
    if (pickup && dropoff) {
      setShowPrices(true);
    }
  };

  return (
    <div className="h-screen flex flex-col relative">
      {/* Simulated Map Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2UwZTBlMCIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />
        
        {/* Map markers simulation */}
        {pickup && (
          <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg animate-pulse">
                <MapPin className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1 h-8 bg-primary opacity-50" />
            </div>
          </div>
        )}
        
        {dropoff && (
          <div className="absolute bottom-1/3 right-1/3">
            <div className="relative">
              <div className="w-12 h-12 bg-destructive rounded-full flex items-center justify-center shadow-lg animate-pulse">
                <MapPin className="w-6 h-6 text-destructive-foreground" />
              </div>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1 h-8 bg-destructive opacity-50" />
            </div>
          </div>
        )}
      </div>

      {/* Top Bar with Logo */}
      <div className="relative z-10 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Navigation className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">RideHub</span>
          </div>
          <Button size="icon" variant="ghost" className="rounded-full">
            <Navigation className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Search Inputs - Floating */}
      <div className="relative z-10 px-4 pt-2">
        <Card className="shadow-2xl">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0">
                <div className="w-3 h-3 rounded-full bg-primary" />
              </div>
              <div className="flex-1">
                <Input
                  placeholder="Pickup location"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="border-0 p-0 h-auto text-base font-medium focus-visible:ring-0"
                  data-testid="input-pickup"
                />
              </div>
            </div>
            
            <div className="h-px bg-border" />
            
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0">
                <div className="w-3 h-3 rounded-full bg-destructive" />
              </div>
              <div className="flex-1">
                <Input
                  placeholder="Drop-off location"
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                  className="border-0 p-0 h-auto text-base font-medium focus-visible:ring-0"
                  data-testid="input-dropoff"
                />
              </div>
            </div>

            {pickup && dropoff && (
              <Button 
                className="w-full" 
                onClick={handleSearchRides}
                data-testid="button-search-rides"
              >
                Search Rides
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Recent Searches */}
        {!showPrices && (
          <div className="mt-4 space-y-2">
            <p className="text-sm text-muted-foreground px-2">Recent searches</p>
            <div className="space-y-2">
              {[
                { from: "Home", to: "Office", time: "2 days ago" },
                { from: "Airport", to: "Downtown", time: "1 week ago" },
              ].map((search, idx) => (
                <Card 
                  key={idx} 
                  className="hover-elevate active-elevate-2 cursor-pointer"
                  onClick={() => {
                    setPickup(search.from);
                    setDropoff(search.to);
                  }}
                >
                  <CardContent className="p-3 flex items-center gap-3">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{search.from} → {search.to}</p>
                      <p className="text-xs text-muted-foreground">{search.time}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Price Comparison Bottom Sheet */}
      <PriceComparisonSheet 
        open={showPrices} 
        onOpenChange={setShowPrices}
        pickup={pickup}
        dropoff={dropoff}
      />

      {/* Quick Stats - Floating at bottom */}
      {!showPrices && (
        <div className="absolute bottom-4 left-4 right-4 z-10">
          <Card className="shadow-xl">
            <CardContent className="p-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold font-mono">3</p>
                  <p className="text-xs text-muted-foreground">Services</p>
                </div>
                <div>
                  <p className="text-2xl font-bold font-mono">4.8</p>
                  <div className="flex items-center justify-center gap-1">
                    <Star className="w-3 h-3 fill-current text-yellow-500" />
                    <p className="text-xs text-muted-foreground">Rating</p>
                  </div>
                </div>
                <div>
                  <p className="text-2xl font-bold font-mono">24/7</p>
                  <p className="text-xs text-muted-foreground">Available</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
