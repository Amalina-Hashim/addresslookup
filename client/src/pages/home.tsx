import { useState } from "react";
import { AddressForm } from "@/components/address-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MapPin } from "lucide-react";

interface SavedAddress {
  addressLine1: string;
  addressLine2: string;
  postalCode: string;
}

export default function Home() {
  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>([]);

  const handleAddressSave = (address: SavedAddress) => {
    setSavedAddresses([...savedAddresses, address]);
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
                      <MapPin className="h-5 w-5 text-gray-500 mt-1" />
                      <div>
                        <p className="font-medium">{address.addressLine1}</p>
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