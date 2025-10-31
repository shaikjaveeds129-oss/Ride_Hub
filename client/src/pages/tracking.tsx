import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Phone, MessageSquare, MapPin, Star, Clock, Navigation } from "lucide-react";

export default function Tracking() {
  const [, navigate] = useLocation();
  const [eta, setEta] = useState(5);
  const [rideStatus, setRideStatus] = useState<"waiting" | "arriving" | "ongoing" | "completed">("waiting");

  // Simulate ride progress
  useEffect(() => {
    const statuses: Array<"waiting" | "arriving" | "ongoing" | "completed"> = ["waiting", "arriving", "ongoing", "completed"];
    let currentIndex = 0;

    const interval = setInterval(() => {
      currentIndex++;
      if (currentIndex < statuses.length) {
        setRideStatus(statuses[currentIndex]);
        if (currentIndex === 1) setEta(2);
        if (currentIndex === 2) setEta(15);
      } else {
        clearInterval(interval);
        setTimeout(() => navigate("/history"), 2000);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [navigate]);

  const driverDetails = {
    name: "Raj Kumar",
    rating: 4.8,
    totalRides: 1250,
    vehicleNumber: "KA 01 AB 1234",
    vehicleModel: "Honda City",
    phone: "+91 98765 43210",
  };

  const statusInfo = {
    waiting: { text: "Finding your driver", color: "text-yellow-600", bgColor: "bg-yellow-50 dark:bg-yellow-950" },
    arriving: { text: "Driver is on the way", color: "text-blue-600", bgColor: "bg-blue-50 dark:bg-blue-950" },
    ongoing: { text: "Trip in progress", color: "text-green-600", bgColor: "bg-green-50 dark:bg-green-950" },
    completed: { text: "Ride completed", color: "text-primary", bgColor: "bg-primary/10" },
  };

  const currentStatus = statusInfo[rideStatus];

  return (
    <div className="h-screen flex flex-col">
      {/* Map Area - Simulated */}
      <div className="flex-1 relative bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2UwZTBlMCIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />
        
        {/* Animated car marker */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse">
          <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center shadow-2xl">
            <Navigation className="w-8 h-8 text-white transform rotate-45" />
          </div>
        </div>

        {/* ETA Badge at top */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
          <Badge className="px-4 py-2 text-base font-mono shadow-lg">
            <Clock className="w-4 h-4 mr-2" />
            {eta} min away
          </Badge>
        </div>

        {/* Back to home button */}
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-4 left-4 bg-background shadow-md"
          onClick={() => navigate("/")}
        >
          <MapPin className="w-5 h-5" />
        </Button>
      </div>

      {/* Bottom Panel */}
      <div className="bg-background border-t">
        {/* Status Banner */}
        <div className={`px-6 py-3 ${currentStatus.bgColor}`}>
          <p className={`text-sm font-medium text-center ${currentStatus.color}`}>
            {currentStatus.text}
          </p>
        </div>

        {/* Driver Info */}
        <div className="p-6 space-y-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                {/* Driver Avatar */}
                <Avatar className="w-16 h-16">
                  <AvatarFallback className="text-lg font-semibold bg-green-600 text-white">
                    {driverDetails.name.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>

                {/* Driver Details */}
                <div className="flex-1">
                  <p className="font-semibold text-lg">{driverDetails.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-current text-yellow-500" />
                      <span className="text-sm font-medium">{driverDetails.rating}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">• {driverDetails.totalRides} rides</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {driverDetails.vehicleModel} • {driverDetails.vehicleNumber}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-2">
                  <Button size="icon" variant="outline" className="rounded-full" data-testid="button-call-driver">
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button size="icon" variant="outline" className="rounded-full" data-testid="button-message-driver">
                    <MessageSquare className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Trip Progress Timeline */}
          <div className="flex items-center justify-between px-4">
            {["Waiting", "Arriving", "Ongoing", "Completed"].map((status, index) => {
              const statusKey = status.toLowerCase() as keyof typeof statusInfo;
              const isActive = ["waiting", "arriving", "ongoing", "completed"].indexOf(rideStatus) >= index;
              const isCurrent = rideStatus === statusKey;
              
              return (
                <div key={status} className="flex flex-col items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${isActive ? "bg-primary" : "bg-muted"} ${isCurrent ? "ring-4 ring-primary/20" : ""}`} />
                  <p className={`text-xs ${isActive ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                    {status}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Cancel Ride */}
          {rideStatus !== "completed" && (
            <Button
              variant="ghost"
              className="w-full text-destructive hover:text-destructive hover:bg-destructive/10"
              data-testid="button-cancel-ride"
            >
              Cancel Ride
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
