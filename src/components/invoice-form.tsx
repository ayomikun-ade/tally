"use client";

import { useState, useMemo } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export type InvoiceItem = {
  name: string;
  quantity: number;
  price: number;
  total: number;
};

export type Invoice = {
  _id?: string;
  clientName: string;
  clientEmail: string;
  senderAddress: string;
  clientAddress: string;
  paymentDue: string;
  paymentTerms: number;
  status: "pending" | "paid" | "draft";
  description: string;
  items: InvoiceItem[];
  total: number;
};

interface InvoiceFormProps {
  invoice?: Invoice; // Optional invoice for editing
  onClose: () => void;
}

export function InvoiceForm({ invoice, onClose }: InvoiceFormProps) {
  const createInvoice = useMutation(api.invoices.createInvoice);
  const updateInvoice = useMutation(api.invoices.updateInvoice);

  const [clientName, setClientName] = useState(invoice?.clientName || "");
  const [clientEmail, setClientEmail] = useState(invoice?.clientEmail || "");
  const [senderAddress, setSenderAddress] = useState(
    invoice?.senderAddress || ""
  );
  const [clientAddress, setClientAddress] = useState(
    invoice?.clientAddress || ""
  );
  const [paymentDue, setPaymentDue] = useState(invoice?.paymentDue || "");
  const [paymentTerms, setPaymentTerms] = useState(invoice?.paymentTerms || 30);
  const [status, setStatus] = useState(invoice?.status || "pending");
  const [description, setDescription] = useState(invoice?.description || "");
  const [items, setItems] = useState(
    invoice?.items || [{ name: "", quantity: 0, price: 0, total: 0 }]
  );
  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.total, 0),
    [items]
  );

  // total is derived from items using useMemo (see below)

  const handleItemChange = (index: number, field: string, value: unknown) => {
    const newItems = [...items];
    // @ts-expect-error type error
    newItems[index][field] = value;
    if (field === "quantity" || field === "price") {
      newItems[index].total = newItems[index].quantity * newItems[index].price;
    }
    setItems(newItems);
  };

  const addItem = () => {
    setItems([...items, { name: "", quantity: 0, price: 0, total: 0 }]);
  };

  const removeItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const invoiceData = {
      clientName,
      clientEmail,
      senderAddress,
      clientAddress,
      paymentDue,
      paymentTerms,
      status: status as "pending" | "paid" | "draft",
      description,
      items,
      total,
    };

    try {
      if (invoice && invoice._id) {
        // Update existing invoice
        await updateInvoice({
          invoiceId: invoice._id,
          updatedFields: invoiceData,
        });
        alert("Invoice updated successfully!");
      } else {
        // Create new invoice
        await createInvoice(invoiceData);
        alert("Invoice created successfully!");
      }
      onClose();
    } catch (error) {
      console.error("Error saving invoice:", error);
      alert("Failed to save invoice.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md"
    >
      <h2 className="text-2xl font-bold mb-6 text-black dark:text-white">
        {invoice ? "Edit Invoice" : "Create New Invoice"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <Label htmlFor="clientName">Client Name</Label>
          <Input
            id="clientName"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="clientEmail">Client Email</Label>
          <Input
            id="clientEmail"
            type="email"
            value={clientEmail}
            onChange={(e) => setClientEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="senderAddress">Sender Address</Label>
          <Textarea
            id="senderAddress"
            value={senderAddress}
            onChange={(e) => setSenderAddress(e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="clientAddress">Client Address</Label>
          <Textarea
            id="clientAddress"
            value={clientAddress}
            onChange={(e) => setClientAddress(e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="paymentDue">Payment Due Date</Label>
          <Input
            id="paymentDue"
            type="date"
            value={paymentDue}
            onChange={(e) => setPaymentDue(e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="paymentTerms">Payment Terms (Days)</Label>
          <Input
            id="paymentTerms"
            type="number"
            value={paymentTerms}
            onChange={(e) => setPaymentTerms(parseInt(e.target.value))}
            required
          />
        </div>
        <div>
          <Label htmlFor="status">Status</Label>
          <Select
            value={status}
            onValueChange={(value: "pending" | "paid" | "draft") =>
              setStatus(value)
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="description">Description</Label>
          <Input
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
      </div>

      <h3 className="text-xl font-bold mb-4 text-black dark:text-white">
        Items
      </h3>
      {items.map((item, index) => (
        <div
          key={index}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4 items-end"
        >
          <div>
            <Label htmlFor={`itemName-${index}`}>Item Name</Label>
            <Input
              id={`itemName-${index}`}
              value={item.name}
              onChange={(e) => handleItemChange(index, "name", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor={`itemQuantity-${index}`}>Quantity</Label>
            <Input
              id={`itemQuantity-${index}`}
              type="number"
              value={item.quantity}
              onChange={(e) =>
                handleItemChange(index, "quantity", parseFloat(e.target.value))
              }
              required
            />
          </div>
          <div>
            <Label htmlFor={`itemPrice-${index}`}>Price</Label>
            <Input
              id={`itemPrice-${index}`}
              type="number"
              value={item.price}
              onChange={(e) =>
                handleItemChange(index, "price", parseFloat(e.target.value))
              }
              required
            />
          </div>
          <div className="flex items-center gap-2">
            <p className="text-black dark:text-white">
              Total: ${item.total.toFixed(2)}
            </p>
            <Button
              type="button"
              variant="destructive"
              onClick={() => removeItem(index)}
            >
              Remove
            </Button>
          </div>
        </div>
      ))}
      <Button type="button" onClick={addItem} className="mb-6">
        Add Item
      </Button>

      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit">
          {invoice ? "Update Invoice" : "Create Invoice"}
        </Button>
      </div>
    </form>
  );
}
