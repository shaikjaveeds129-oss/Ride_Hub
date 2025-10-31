import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Car, Bike, Users, Clock, Check, TrendingDown } from "lucide-react";
import { useLocation } from "wouter";

interface PriceQuote {
  service: "uber" | "ola" | "rapido";
  serviceName: string;
  vehicleType: string;
  price: number;
  eta: number;
  surgeMultiplier: number;
  icon: React.ReactNode;
  color: string;
}

interface PriceComparisonSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pickup: string;
  dropoff: string;
}

export function PriceComparisonSheet({ 
  open, 
  onOpenChange,
  pickup,
  dropoff
}: PriceComparisonSheetProps) {
  const [, navigate] = useLocation();
  const [selectedQuote, setSelectedQuote] = useState<PriceQuote | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulated price quotes - in real app, this would come from API
  const quotes: PriceQuote[] = [
    {
      service: "uber",
      serviceName: "Uber Go",
      vehicleType: "Hatchback",
      price: 189,
      eta: 3,
      surgeMultiplier: 1.0,
      icon: <Car className="w-6 h-6" />,
      color: "bg-black",
    },
    {
      service: "ola",
      serviceName: "Ola Mini",
      vehicleType: "Hatchback",
      price: 165,
      eta: 5,
      surgeMultiplier: 1.2,
      icon: <Car className="w-6 h-6" />,
      color: "bg-green-600",
    },
    {
      service: "rapido",
      serviceName: "Rapido Bike",
      vehicleType: "Bike",
      price: 45,
      eta: 2,
      surgeMultiplier: 1.0,
      icon: <Bike className="w-6 h-6" />,
      color: "bg-yellow-500",
    },
    {
      service: "uber",
      serviceName: "Uber Premier",
      vehicleType: "Sedan",
      price: 299,
      eta: 4,
      surgeMultiplier: 1.0,
      icon: <Car className="w-6 h-6" />,
      color: "bg-black",
    },
    {
      service: "ola",
      serviceName: "Ola Share",
      vehicleType: "Shared",
      price: 99,
      eta: 7,
      surgeMultiplier: 1.0,
      icon: <Users className="w-6 h-6" />,
      color: "bg-green-600",
    },
    {
      service: "rapido",
      serviceName: "Rapido Auto",
      vehicleType: "Auto",
      price: 85,
      eta: 3,
      surgeMultiplier: 1.1,
      icon: <Car className="w-6 h-6" />,
      color: "bg-yellow-500",
    },
  ];

  // Find cheapest ride
  const cheapestQuote = quotes.reduce((min, quote) => 
    quote.price < min.price ? quote : min
  );

  // Simulate loading
  useState(() => {
    setTimeout(() => setIsLoading(false), 1500);
  });

  const handleSelectRide = (quote: PriceQuote) => {
    setSelectedQuote(quote);
  };

  const handleBookRide = () => {
    if (selectedQuote) {
      navigate(`/book?service=${selectedQuote.service}&type=${selectedQuote.vehicleType}&price=${selectedQuote.price}`);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl p-0">
        <div className="h-full flex flex-col">
          {/* Drag Handle */}
          <div className="flex justify-center pt-3 pb-2">
            <div className="w-12 h-1 bg-muted rounded-full" />
          </div>

          <SheetHeader className="px-6 pb-4">
            <SheetTitle>Available Rides</SheetTitle>
            <SheetDescription>
              {pickup} → {dropoff}
            </SheetDescription>
          </SheetHeader>

          {/* Filter Pills */}
          <div className="px-6 pb-4 flex gap-2 overflow-x-auto">
            <Badge variant="outline" className="whitespace-nowrap">Cheapest First</Badge>
            <Badge variant="outline" className="whitespace-nowrap">Fastest</Badge>
            <Badge variant="outline" className="whitespace-nowrap">Premium</Badge>
          </div>

          {/* Price Cards - Scrollable */}
          <div className="flex-1 overflow-y-auto px-6 space-y-3 pb-24">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <Skeleton className="w-12 h-12 rounded-xl" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-20" />
                      </div>
                      <Skeleton className="h-8 w-20" />
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              quotes.map((quote, idx) => (
                <Card
                  key={idx}
                  className={`hover-elevate active-elevate-2 cursor-pointer transition-all ${
                    selectedQuote?.service === quote.service && 
                    selectedQuote?.vehicleType === quote.vehicleType
                      ? "border-2 border-primary"
                      : ""
                  }`}
                  onClick={() => handleSelectRide(quote)}
                  data-testid={`ride-option-${quote.service}-${quote.vehicleType}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      {/* Service Logo */}
                      <div className={`w-12 h-12 ${quote.color} rounded-xl flex items-center justify-center text-white flex-shrink-0`}>
                        {quote.icon}
                      </div>

                      {/* Service Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold truncate">{quote.serviceName}</p>
                          {quote.service === cheapestQuote.service && 
                           quote.vehicleType === cheapestQuote.vehicleType && (
                            <Badge variant="outline" className="text-xs gap-1">
                              <TrendingDown className="w-3 h-3" />
                              Best Price
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-3 mt-1">
                          <p className="text-sm text-muted-foreground">{quote.vehicleType}</p>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            <span>{quote.eta} min</span>
                          </div>
                          {quote.surgeMultiplier > 1.0 && (
                            <Badge variant="destructive" className="text-xs">
                              {quote.surgeMultiplier}x surge
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Price & Selection */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <div className="text-right">
                          <p className="text-xl font-bold font-mono">₹{quote.price}</p>
                        </div>
                        {selectedQuote?.service === quote.service && 
                         selectedQuote?.vehicleType === quote.vehicleType && (
                          <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-primary-foreground" />
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Bottom CTA */}
          {selectedQuote && (
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-background border-t">
              <Button 
                className="w-full h-14 text-base font-semibold" 
                onClick={handleBookRide}
                data-testid="button-book-ride"
              >
                Book {selectedQuote.serviceName} for ₹{selectedQuote.price}
              </Button>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
