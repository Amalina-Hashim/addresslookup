import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AddressSearch } from "./address-search";
import { OneMapResult } from "@/lib/oneMap";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  addressLine1: z.string().min(1, "Address line 1 is required"),
  addressLine2: z.string(),
  postalCode: z.string().min(6, "Postal code must be 6 digits"),
});

type FormData = z.infer<typeof formSchema>;

interface AddressFormProps {
  onSave?: (address: FormData) => void;
}

export function AddressForm({ onSave }: AddressFormProps) {
  const { toast } = useToast();
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      addressLine1: "",
      addressLine2: "",
      postalCode: "",
    },
  });

  const onSubmit = (data: FormData) => {
    toast({
      title: "Address submitted",
      description: "Your address has been saved successfully",
    });
    if (onSave) {
      onSave(data);
    }
    form.reset();
  };

  const handleAddressSelect = (address: OneMapResult) => {
    form.setValue("addressLine1", `${address.BLK_NO} ${address.ROAD_NAME}`);
    form.setValue("addressLine2", address.BUILDING);
    form.setValue("postalCode", address.POSTAL);
  };

  return (
    <Card className="w-full max-w-lg mx-auto">
      <CardHeader>
        <CardTitle>Address Search</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              <AddressSearch onSelect={handleAddressSelect} />

              <FormField
                control={form.control}
                name="addressLine1"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address Line 1</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="addressLine2"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address Line 2</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="postalCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Postal Code</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button type="submit" className="w-full">
              Save Address
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}