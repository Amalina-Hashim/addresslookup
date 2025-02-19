import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Command, CommandGroup, CommandItem } from "@/components/ui/command";
import { OneMapResult } from "@/lib/oneMap";
import { Loader2 } from "lucide-react";

interface AddressSearchProps {
  onSelect: (address: OneMapResult) => void;
}

export function AddressSearch({ onSelect }: AddressSearchProps) {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const { data: addresses = [], isLoading, error } = useQuery({
    queryKey: ["/api/address/search", search],
    queryFn: async () => {
      if (!search || search.length < 2) return [];
      console.log("Fetching addresses for query:", search);
      const res = await fetch(`/api/address/search?q=${encodeURIComponent(search)}`);

      if (!res.ok) {
        const error = await res.json();
        console.error("Failed to fetch addresses:", error);
        throw new Error(error.message || "Failed to fetch addresses");
      }

      const data = await res.json();
      console.log("Address search results:", data);
      return data || [];
    },
    enabled: search.length >= 2,
  });

  console.log("Current search state:", { search, addresses, isLoading, error });

  const handleSelect = (address: OneMapResult) => {
    onSelect(address);
    setSearch("");
    setIsOpen(false);
  };

  return (
    <Command className="rounded-lg border shadow-md">
      <input
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        placeholder="Type to search address..."
      />

      {isOpen && (
        <>
          {isLoading && (
            <div className="p-4 text-center">
              <Loader2 className="h-4 w-4 animate-spin inline" />
            </div>
          )}

          {error && (
            <div className="p-4 text-center text-red-500 text-sm">
              Failed to load addresses. Please try again.
            </div>
          )}

          {addresses && addresses.length > 0 && (
            <CommandGroup>
              {addresses.map((address: OneMapResult, index: number) => (
                <CommandItem
                  key={`${address.ADDRESS}-${index}`}
                  onSelect={() => handleSelect(address)}
                  className="cursor-pointer hover:bg-gray-100"
                >
                  <div className="py-2">
                    <div className="font-medium">{address.BUILDING || address.ADDRESS}</div>
                    <div className="text-sm text-muted-foreground">
                      {address.BLK_NO} {address.ROAD_NAME} {address.POSTAL && `(${address.POSTAL})`}
                    </div>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          )}

          {search.length >= 2 && addresses.length === 0 && !isLoading && !error && (
            <div className="p-4 text-center text-sm text-muted-foreground">
              No addresses found
            </div>
          )}
        </>
      )}
    </Command>
  );
}