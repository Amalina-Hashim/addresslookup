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

  const { data: addresses, isLoading } = useQuery({
    queryKey: ["/api/address/search", search],
    queryFn: async () => {
      if (!search || search.length < 2) return [];
      const res = await fetch(`/api/address/search?q=${encodeURIComponent(search)}`);
      if (!res.ok) throw new Error("Failed to fetch addresses");
      return res.json();
    },
    enabled: search.length >= 2,
  });

  return (
    <Command className="rounded-lg border shadow-md">
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        placeholder="Search address..."
      />

      {isLoading && (
        <div className="p-4 text-center">
          <Loader2 className="h-4 w-4 animate-spin inline" />
        </div>
      )}

      {addresses && addresses.length > 0 && (
        <CommandGroup>
          {addresses.map((address: OneMapResult) => (
            <CommandItem
              key={address.ADDRESS}
              onSelect={() => onSelect(address)}
              className="cursor-pointer"
            >
              <div>
                <div className="font-medium">{address.BUILDING}</div>
                <div className="text-sm text-muted-foreground">
                  {address.BLK_NO} {address.ROAD_NAME}
                </div>
              </div>
            </CommandItem>
          ))}
        </CommandGroup>
      )}
    </Command>
  );
}
