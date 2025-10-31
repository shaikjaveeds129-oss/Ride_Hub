import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  CreditCard, 
  MapPin, 
  Bell, 
  HelpCircle, 
  Shield, 
  ChevronRight,
  Star,
  Trophy,
  LogOut
} from "lucide-react";

export default function Profile() {
  const userProfile = {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+91 98765 43210",
    memberSince: "Oct 2024",
    totalRides: 24,
    totalSpent: 4850,
    avgRating: 4.9,
  };

  const menuItems = [
    { icon: <User className="w-5 h-5" />, label: "Edit Profile", badge: null },
    { icon: <CreditCard className="w-5 h-5" />, label: "Payment Methods", badge: "2" },
    { icon: <MapPin className="w-5 h-5" />, label: "Saved Addresses", badge: "3" },
    { icon: <Bell className="w-5 h-5" />, label: "Notifications", badge: null },
    { icon: <Trophy className="w-5 h-5" />, label: "Rewards & Offers", badge: "New" },
    { icon: <HelpCircle className="w-5 h-5" />, label: "Help & Support", badge: null },
    { icon: <Shield className="w-5 h-5" />, label: "Privacy & Safety", badge: null },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-primary/80 p-6 pb-12">
        <div className="flex items-center gap-4">
          <Avatar className="w-20 h-20 border-4 border-primary-foreground/20">
            <AvatarFallback className="text-2xl font-bold bg-primary-foreground/20 text-primary-foreground">
              {userProfile.name.split(" ").map(n => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div className="text-primary-foreground">
            <h1 className="text-2xl font-bold">{userProfile.name}</h1>
            <p className="text-sm opacity-90">{userProfile.email}</p>
            <p className="text-xs opacity-75 mt-1">Member since {userProfile.memberSince}</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-4 -mt-8 grid grid-cols-3 gap-3 mb-6">
        <Card className="shadow-lg">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold font-mono">{userProfile.totalRides}</p>
            <p className="text-xs text-muted-foreground mt-1">Total Rides</p>
          </CardContent>
        </Card>
        <Card className="shadow-lg">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold font-mono">₹{userProfile.totalSpent}</p>
            <p className="text-xs text-muted-foreground mt-1">Total Spent</p>
          </CardContent>
        </Card>
        <Card className="shadow-lg">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-1">
              <Star className="w-4 h-4 fill-current text-yellow-500" />
              <p className="text-2xl font-bold font-mono">{userProfile.avgRating}</p>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Avg Rating</p>
          </CardContent>
        </Card>
      </div>

      {/* Menu Items */}
      <div className="px-4 space-y-2">
        {menuItems.map((item, index) => (
          <Card
            key={index}
            className="hover-elevate active-elevate-2 cursor-pointer"
            data-testid={`menu-item-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-muted-foreground">{item.icon}</div>
                  <p className="font-medium">{item.label}</p>
                </div>
                <div className="flex items-center gap-2">
                  {item.badge && (
                    <Badge variant={item.badge === "New" ? "default" : "secondary"} className="text-xs">
                      {item.badge}
                    </Badge>
                  )}
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Logout Button */}
      <div className="px-4 mt-6">
        <Button
          variant="outline"
          className="w-full text-destructive hover:text-destructive hover:bg-destructive/10"
          data-testid="button-logout"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>

      {/* App Version */}
      <p className="text-center text-xs text-muted-foreground mt-8">
        RideHub v1.0.0
      </p>
    </div>
  );
}
