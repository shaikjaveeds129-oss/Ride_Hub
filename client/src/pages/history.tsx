import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Clock, MoreVertical } from "lucide-react";
import { format } from "date-fns";

export default function History() {
  // Mock ride history - in real app, this would come from API
  const rides = [
    {
      id: "1",
      service: "Uber",
      serviceLogo: "bg-black",
      vehicleType: "Uber Go",
      pickup: "Koramangala",
      dropoff: "MG Road",
      date: new Date("2025-10-30T14:30:00"),
      price: 189,
      status: "completed",
      distance: "8.5 km",
    },
    {
      id: "2",
      service: "Ola",
      serviceLogo: "bg-green-600",
      vehicleType: "Ola Mini",
      pickup: "Indiranagar",
      dropoff: "Electronic City",
      date: new Date("2025-10-28T09:15:00"),
      price: 345,
      status: "completed",
      distance: "22 km",
    },
    {
      id: "3",
      service: "Rapido",
      serviceLogo: "bg-yellow-500",
      vehicleType: "Bike",
      pickup: "HSR Layout",
      dropoff: "Koramangala",
      date: new Date("2025-10-25T18:45:00"),
      price: 45,
      status: "completed",
      distance: "3.2 km",
    },
    {
      id: "4",
      service: "Uber",
      serviceLogo: "bg-black",
      vehicleType: "Uber Premier",
      pickup: "Airport",
      dropoff: "Whitefield",
      date: new Date("2025-10-22T22:00:00"),
      price: 599,
      status: "completed",
      distance: "35 km",
    },
  ];

  const totalRides = rides.length;
  const totalSpent = rides.reduce((sum, ride) => sum + ride.price, 0);
  const avgPrice = Math.round(totalSpent / totalRides);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-background border-b z-10 p-4">
        <h1 className="text-2xl font-bold">Ride History</h1>
        <p className="text-sm text-muted-foreground">All your past trips</p>
      </div>

      {/* Stats Cards */}
      <div className="p-4 grid grid-cols-3 gap-3">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold font-mono">{totalRides}</p>
            <p className="text-xs text-muted-foreground mt-1">Total Rides</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold font-mono">₹{totalSpent}</p>
            <p className="text-xs text-muted-foreground mt-1">Total Spent</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold font-mono">₹{avgPrice}</p>
            <p className="text-xs text-muted-foreground mt-1">Avg. Fare</p>
          </CardContent>
        </Card>
      </div>

      {/* Ride List */}
      <div className="px-4 space-y-3">
        {rides.map((ride) => (
          <Card key={ride.id} className="hover-elevate active-elevate-2" data-testid={`ride-${ride.id}`}>
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                {/* Service Logo */}
                <div className={`w-10 h-10 ${ride.serviceLogo} rounded-lg flex items-center justify-center text-white flex-shrink-0`}>
                  <MapPin className="w-5 h-5" />
                </div>

                {/* Ride Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{ride.service}</p>
                      <Badge variant="outline" className="text-xs">{ride.vehicleType}</Badge>
                    </div>
                    <p className="text-lg font-bold font-mono">₹{ride.price}</p>
                  </div>

                  <div className="space-y-1 text-sm">
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      <p className="text-muted-foreground truncate">{ride.pickup}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-destructive mt-1.5 flex-shrink-0" />
                      <p className="text-muted-foreground truncate">{ride.dropoff}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{format(ride.date, "MMM d, yyyy")}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{format(ride.date, "h:mm a")}</span>
                    </div>
                    <span>{ride.distance}</span>
                  </div>
                </div>

                {/* More Options */}
                <Button size="icon" variant="ghost" className="flex-shrink-0">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
