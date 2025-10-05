"use client";
import { toast } from "sonner";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PhoneInput } from "@/components/ui/phone-input";
import { Plus, Trash2 } from "lucide-react";
import { TagsInput } from "@/components/ui/tag-input";
import { Checkbox } from "@/components/ui/checkbox";
import { Spinner } from "@/components/ui/spinner";

const productSchema = z.object({
  name: z.string().min(1, "Product name is required").max(200),
  weight: z.string().min(1, "Weight is required").max(50),
  moq: z.string().min(1, "MOQ is required").max(50),
  colors: z
    .array(z.string())
    .min(1, {
      error: "Please select at least one item",
    })
    .optional(),
  sizes: z
    .array(z.string())
    .min(1, {
      error: "Please select at least one item",
    })
    .optional(),
  prices: z
    .array(z.string())
    .min(1, {
      error: "Please select at least one item",
    })
    .optional(),
  materials: z
    .array(z.string())
    .min(1, {
      error: "Please select at least one item",
    })
    .optional(),
  isCustomizable: z.boolean(),
  estimatedDispatchTime: z
    .string()
    .min(1, "Dispatch time is required")
    .max(100),
  note: z.string().max(500).optional(),
  // Additional supplier-relevant fields
  certifications: z
    .array(z.string())
    .min(1, {
      error: "Please select at least one item",
    })
    .optional(),
  paymentTerms: z.string().max(200).optional(),
  packaging: z.string().max(200).optional(),
});

const formSchema = z.object({
  supplier: z.string().min(1).min(4).max(500),
  address: z.string().min(6).max(1000),
  phone: z.string().min(14),
  wechat: z.string().min(1).min(4).max(20).optional(),
  note: z.string().max(1000).optional(),
  products: z.array(productSchema).min(1, "At least one product is required"),
});

type FormData = z.infer<typeof formSchema>;

export default function MyForm() {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      supplier: "",
      address: "",
      phone: "",
      wechat: "",
      products: [
        {
          name: "",
          weight: "",
          moq: "",
          colors: [],
          sizes: [],
          prices: [],
          materials: [],
          certifications: [],
          isCustomizable: false,
          estimatedDispatchTime: "",
          note: "",
          paymentTerms: "",
          packaging: "",
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "products",
  });

  async function onSubmit(values: FormData) {
    const formspreeId = "meqdjvny";
    if (!formspreeId) {
      toast.error("Formspree ID is missing. Set NEXT_PUBLIC_FORMSPREE_ID.");
      return;
    }

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => undefined);
        throw new Error(errorBody?.error || "Submission failed");
      }

      toast.success("Form submitted successfully.");
      form.reset();
    } catch (error) {
      console.error("Form submission error", error);
      toast.error("Failed to submit the form. Please try again.");
    }
  }

  const addProduct = () => {
    append({
      name: "",
      weight: "",
      colors: [],
      sizes: [],
      prices: [],
      materials: [],
      certifications: [],
      moq: "",

      isCustomizable: false,
      estimatedDispatchTime: "",
      note: "",
      paymentTerms: "",
      packaging: "",
    });
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-8 max-w-4xl mx-auto py-10"
      >
        {/* Supplier Information Section */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Supplier Information</h2>

          <FormField
            control={form.control}
            name="supplier"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Supplier's Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Supplier's Business Name"
                    type="text"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  This is the supplier's display Name
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Address</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="shop 8, block 1, yupinju building, Yiwu market"
                    className="resize-none"
                    {...field}
                  />
                </FormControl>
                <FormDescription>Supplier's business address </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem className="flex flex-col items-start">
                <FormLabel>Phone number</FormLabel>
                <FormControl className="w-full">
                  <PhoneInput
                    placeholder="+861234567890"
                    {...field}
                    defaultCountry="CN"
                    initialValueFormat="national"
                    international
                  />
                </FormControl>
                <FormDescription>Enter your phone number.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="wechat"
            render={({ field }) => (
              <FormItem>
                <FormLabel>WeChat ID</FormLabel>
                <FormControl>
                  <Input placeholder="12345678" type="text" {...field} />
                </FormControl>
                <FormDescription>This is supplier's wechat ID</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="note"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Note</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Something about Supplier"
                    className="resize-none"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  You can add some details about supplier.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Products Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Products</h2>
          </div>

          {fields.map((field, index) => (
            <div key={field.id} className="border rounded-lg p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Product {index + 1}</h3>
                {fields.length > 1 && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => remove(index)}
                    className="flex items-center gap-2"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name={`products.${index}.name`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter product name"
                          type="text"
                          {...field}
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name={`products.${index}.weight`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Weight</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 2.5kg" type="" {...field} />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name={`products.${index}.moq`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>MOQ</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., 100 pieces"
                          type=""
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Please enter the minimum order quantity and the unit
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name={`products.${index}.prices`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Prices</FormLabel>
                      <FormControl>
                        <TagsInput
                          value={field.value || []}
                          onValueChange={field.onChange}
                          placeholder="Enter your tags"
                        />
                      </FormControl>
                      <FormDescription>
                        e.g., $10:100-199pcs, $20:200-299pcs $30:300pcs+
                      </FormDescription>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name={`products.${index}.colors`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Colors</FormLabel>
                      <FormControl>
                        <TagsInput
                          value={field.value || []}
                          onValueChange={field.onChange}
                          placeholder="Enter your tags"
                        />
                      </FormControl>
                      <FormDescription>e.g., Red, Blue, Green</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name={`products.${index}.sizes`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Sizes</FormLabel>
                      <FormControl>
                        <TagsInput
                          value={field.value || []}
                          onValueChange={field.onChange}
                          placeholder="Enter your tags"
                        />
                      </FormControl>
                      <FormDescription>e.g., S, M, L, XL</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name={`products.${index}.materials`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Materials</FormLabel>
                      <FormControl>
                        <TagsInput
                          value={field.value || []}
                          onValueChange={field.onChange}
                          placeholder="Enter your tags"
                        />
                      </FormControl>
                      <FormDescription>
                        e.g., Cotton, Polyester, etc.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`products.${index}.certifications`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Certifications</FormLabel>
                      <FormControl>
                        <TagsInput
                          value={field.value || []}
                          onValueChange={field.onChange}
                          placeholder="Enter your tags"
                        />
                      </FormControl>
                      <FormDescription>e.g., ISO 9001, CE, FDA</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name={`products.${index}.estimatedDispatchTime`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Estimated Dispatch Time</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., 7-10 business days"
                          {...field}
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name={`products.${index}.paymentTerms`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Payment Terms</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., 30% advance, 70% on delivery"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name={`products.${index}.packaging`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Packaging</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., Individual boxes, Bulk packaging"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`products.${index}.isCustomizable`}
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>Is product customizable</FormLabel>
                        <FormDescription>
                          Check if product can be customized.
                        </FormDescription>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name={`products.${index}.note`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Additional Notes</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Any additional information about this product..."
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
          ))}
          <div className="flex justify-end">
            <Button type="button" variant="outline" onClick={addProduct}>
              <Plus className="h-4 w-4" />
              Add Product
            </Button>
          </div>
        </div>

        <Button
          type="submit"
          className="w-full"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitted ? <Spinner /> : null}
          {form.formState.isSubmitted ? "Submiting" : "Submit"}
        </Button>
      </form>
    </Form>
  );
}
