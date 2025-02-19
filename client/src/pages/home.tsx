import { useState } from "react";
import { AddressForm } from "@/components/address-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { HomeIcon, Briefcase, MapPin } from "lucide-react";

interface SavedAddress {
  addressLine1: string;
  addressLine2: string;
  postalCode: string;
  category: "HOME" | "WORK" | "OTHER";
}

export default function HomePage() {
  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>([]);

  const handleAddressSave = (address: SavedAddress) => {
    setSavedAddresses((prev) => [...prev, address]);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "HOME":
        return <HomeIcon className="h-5 w-5 text-blue-500" />;
      case "WORK":
        return <Briefcase className="h-5 w-5 text-green-500" />;
      default:
        return <MapPin className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <AddressForm onSave={handleAddressSave} />

        {savedAddresses.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Saved Addresses</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px] w-full rounded-md border p-4">
                <div className="space-y-4">
                  {savedAddresses.map((address, index) => (
                    <div
                      key={index}
                      className="flex items-start space-x-4 p-4 rounded-lg border bg-white"
                    >
                      <div className="flex-shrink-0">
                        {getCategoryIcon(address.category)}
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{address.addressLine1}</p>
                          <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                            {address.category}
                          </span>
                        </div>
                        {address.addressLine2 && (
                          <p className="text-sm text-gray-600">{address.addressLine2}</p>
                        )}
                        <p className="text-sm text-gray-600">Postal: {address.postalCode}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}