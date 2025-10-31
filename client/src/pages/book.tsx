import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MapPin, CreditCard, Wallet, Smartphone, Banknote, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function BookRide() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [selectedPayment, setSelectedPayment] = useState("card");
  const [isBooking, setIsBooking] = useState(false);

  // In real app, these would come from URL params or state
  const rideDetails = {
    service: "ola",
    serviceName: "Ola Mini",
    vehicleType: "Hatchback",
    pickup: "Koramangala, Bangalore",
    dropoff: "MG Road, Bangalore",
    distance: "8.5 km",
    duration: "25 min",
    price: 165,
    baseFare: 145,
    taxes: 20,
  };

  const paymentMethods = [
    { id: "card", label: "Credit/Debit Card", icon: <CreditCard className="w-5 h-5" />, last4: "4242" },
    { id: "upi", label: "UPI", icon: <Smartphone className="w-5 h-5" />, last4: "GPay" },
    { id: "wallet", label: "Wallet", icon: <Wallet className="w-5 h-5" />, last4: "₹250" },
    { id: "cash", label: "Cash", icon: <Banknote className="w-5 h-5" />, last4: null },
  ];

  const handleConfirmBooking = async () => {
    setIsBooking(true);
    
    // Simulate booking API call
    setTimeout(() => {
      toast({
        title: "Ride booked successfully!",
        description: "Your driver will arrive in 5 minutes",
      });
      setIsBooking(false);
      navigate("/tracking");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <div className="sticky top-0 bg-background border-b z-10 p-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/")}
            data-testid="button-back"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold">Confirm Booking</h1>
            <p className="text-sm text-muted-foreground">{rideDetails.serviceName}</p>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-4 mt-4">
        {/* Route Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Route Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <div className="flex flex-col items-center gap-2 pt-1">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <div className="w-0.5 flex-1 bg-border" />
                <div className="w-3 h-3 rounded-full bg-destructive" />
              </div>
              <div className="flex-1 space-y-4">
                <div>
                  <p className="font-medium">{rideDetails.pickup}</p>
                  <p className="text-sm text-muted-foreground">Pickup location</p>
                </div>
                <div>
                  <p className="font-medium">{rideDetails.dropoff}</p>
                  <p className="text-sm text-muted-foreground">Drop-off location</p>
                </div>
              </div>
            </div>
            <div className="flex gap-6 pt-2 border-t">
              <div>
                <p className="text-sm text-muted-foreground">Distance</p>
                <p className="font-semibold">{rideDetails.distance}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="font-semibold">{rideDetails.duration}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Service Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Service Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center text-white">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold">{rideDetails.serviceName}</p>
                  <p className="text-sm text-muted-foreground">{rideDetails.vehicleType}</p>
                </div>
              </div>
              <Badge variant="outline">Ola</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Payment Method</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className={`p-3 rounded-lg border-2 cursor-pointer transition-all hover-elevate active-elevate-2 ${
                  selectedPayment === method.id
                    ? "border-primary bg-primary/5"
                    : "border-border"
                }`}
                onClick={() => setSelectedPayment(method.id)}
                data-testid={`payment-${method.id}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-muted-foreground">{method.icon}</div>
                    <div>
                      <p className="font-medium">{method.label}</p>
                      {method.last4 && (
                        <p className="text-sm text-muted-foreground">
                          {method.id === "card" ? `••••${method.last4}` : method.last4}
                        </p>
                      )}
                    </div>
                  </div>
                  {selectedPayment === method.id && (
                    <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-primary-foreground" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Fare Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Fare Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Base Fare</span>
              <span className="font-mono">₹{rideDetails.baseFare}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Taxes & Fees</span>
              <span className="font-mono">₹{rideDetails.taxes}</span>
            </div>
            <div className="h-px bg-border" />
            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span className="font-mono">₹{rideDetails.price}</span>
            </div>
          </CardContent>
        </Card>

        {/* Confirm Button */}
        <Button
          className="w-full h-14 text-base font-semibold"
          onClick={handleConfirmBooking}
          disabled={isBooking}
          data-testid="button-confirm-booking"
        >
          {isBooking ? "Booking..." : `Confirm & Pay ₹${rideDetails.price}`}
        </Button>

        <p className="text-xs text-center text-muted-foreground px-4">
          By confirming, you agree to RideHub's terms and conditions
        </p>
      </div>
    </div>
  );
}
