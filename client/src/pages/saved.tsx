import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Home, Briefcase, MapPin, Plus, Trash2, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SavedLocation {
  id: string;
  label: string;
  address: string;
  icon: React.ReactNode;
  iconColor: string;
}

export default function SavedLocations() {
  const { toast } = useToast();
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newLabel, setNewLabel] = useState("");
  const [newAddress, setNewAddress] = useState("");

  // Mock saved locations - in real app, this would come from API
  const [locations, setLocations] = useState<SavedLocation[]>([
    {
      id: "1",
      label: "Home",
      address: "Koramangala 5th Block, Bangalore",
      icon: <Home className="w-5 h-5" />,
      iconColor: "text-primary",
    },
    {
      id: "2",
      label: "Work",
      address: "MG Road, Bangalore",
      icon: <Briefcase className="w-5 h-5" />,
      iconColor: "text-chart-4",
    },
    {
      id: "3",
      label: "Gym",
      address: "Indiranagar, Bangalore",
      icon: <Star className="w-5 h-5" />,
      iconColor: "text-chart-2",
    },
  ]);

  const handleAddLocation = () => {
    if (newLabel && newAddress) {
      const newLocation: SavedLocation = {
        id: Date.now().toString(),
        label: newLabel,
        address: newAddress,
        icon: <MapPin className="w-5 h-5" />,
        iconColor: "text-muted-foreground",
      };
      setLocations([...locations, newLocation]);
      setNewLabel("");
      setNewAddress("");
      setShowAddDialog(false);
      toast({
        title: "Location saved",
        description: `${newLabel} has been added to your saved locations`,
      });
    }
  };

  const handleDeleteLocation = (id: string) => {
    setLocations(locations.filter((loc) => loc.id !== id));
    toast({
      title: "Location removed",
      description: "The location has been deleted",
    });
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-background border-b z-10 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Saved Places</h1>
            <p className="text-sm text-muted-foreground">Quick access to frequent locations</p>
          </div>
          <Button
            size="icon"
            onClick={() => setShowAddDialog(true)}
            data-testid="button-add-location"
          >
            <Plus className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Saved Locations List */}
      <div className="p-4 space-y-3">
        {locations.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <MapPin className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No saved locations</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Add your frequent destinations for quick access
              </p>
              <Button onClick={() => setShowAddDialog(true)}>
                <Plus className="w-4 h-4" />
                Add Location
              </Button>
            </CardContent>
          </Card>
        ) : (
          locations.map((location) => (
            <Card
              key={location.id}
              className="hover-elevate active-elevate-2"
              data-testid={`location-${location.id}`}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div className={`w-12 h-12 bg-muted rounded-xl flex items-center justify-center ${location.iconColor} flex-shrink-0`}>
                    {location.icon}
                  </div>

                  {/* Location Details */}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold">{location.label}</p>
                    <p className="text-sm text-muted-foreground truncate">{location.address}</p>
                  </div>

                  {/* Delete Button */}
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleDeleteLocation(location.id)}
                    data-testid={`button-delete-${location.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Add Location Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Saved Location</DialogTitle>
            <DialogDescription>
              Save a location for quick access when booking rides
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="label">Label</Label>
              <Input
                id="label"
                placeholder="Home, Work, Gym..."
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                data-testid="input-location-label"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                placeholder="Enter full address"
                value={newAddress}
                onChange={(e) => setNewAddress(e.target.value)}
                data-testid="input-location-address"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddLocation} data-testid="button-save-location">
              Save Location
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
