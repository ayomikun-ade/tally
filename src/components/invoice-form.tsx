"use client";

import { useState, useMemo } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { toast } from "sonner";
import type { Id } from "../../convex/_generated/dataModel";

export type Address = {
  street: string;
  city: string;
  postCode: string;
  country: string;
};

export type InvoiceItem = {
  name: string;
  quantity: number;
  price: number;
  total: number;
};

export type InvoiceStatus = "pending" | "paid" | "draft";

export type Invoice = {
  _id: Id<"invoices">;
  _creationTime: number;
  invoiceId: string;
  clientName: string;
  clientEmail: string;
  senderAddress: Address;
  clientAddress: Address;
  issueDate: string;
  paymentDue: string;
  paymentTerms: number;
  status: InvoiceStatus;
  description: string;
  items: InvoiceItem[];
  total: number;
  createdAt: number;
};

const emptyAddress: Address = { street: "", city: "", postCode: "", country: "" };

interface InvoiceFormProps {
  invoice?: Invoice;
  onClose: () => void;
}

export function InvoiceForm({ invoice, onClose }: InvoiceFormProps) {
  const createInvoice = useMutation(api.invoices.createInvoice);
  const updateInvoice = useMutation(api.invoices.updateInvoice);

  const [clientName, setClientName] = useState(invoice?.clientName ?? "");
  const [clientEmail, setClientEmail] = useState(invoice?.clientEmail ?? "");
  const [senderAddress, setSenderAddress] = useState<Address>(
    invoice?.senderAddress ?? emptyAddress
  );
  const [clientAddress, setClientAddress] = useState<Address>(
    invoice?.clientAddress ?? emptyAddress
  );
  const [issueDate, setIssueDate] = useState(invoice?.issueDate ?? "");
  const [paymentDue, setPaymentDue] = useState(invoice?.paymentDue ?? "");
  const [paymentTerms, setPaymentTerms] = useState(invoice?.paymentTerms ?? 30);
  const [status, setStatus] = useState(invoice?.status ?? "pending");
  const [description, setDescription] = useState(invoice?.description ?? "");
  const [items, setItems] = useState<InvoiceItem[]>(
    invoice?.items ?? [{ name: "", quantity: 0, price: 0, total: 0 }]
  );

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.total, 0),
    [items]
  );

  const handleItemChange = (index: number, field: keyof InvoiceItem, value: string | number) => {
    const newItems = [...items];
    const item = { ...newItems[index], [field]: value };
    item.total = item.quantity * item.price;
    newItems[index] = item;
    setItems(newItems);
  };

  const addItem = () =>
    setItems([...items, { name: "", quantity: 0, price: 0, total: 0 }]);

  const removeItem = (index: number) =>
    setItems(items.filter((_, i) => i !== index));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      clientName,
      clientEmail,
      senderAddress,
      clientAddress,
      issueDate,
      paymentDue,
      paymentTerms,
      status: status as "pending" | "paid" | "draft",
      description,
      items,
      total,
    };
    try {
      if (invoice?._id) {
        await updateInvoice({
          invoiceId: invoice._id,
          updatedFields: payload,
        });
        toast.success("Invoice updated");
      } else {
        await createInvoice(payload);
        toast.success("Invoice created");
      }
      onClose();
    } catch (error) {
      console.error("Error saving invoice:", error);
      toast.error("Failed to save invoice");
    }
  };

  const renderAddress = (
    label: string,
    value: Address,
    setValue: (v: Address) => void,
    prefix: string
  ) => (
    <fieldset className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
      <legend className="text-brand-1 font-bold col-span-full mb-2">{label}</legend>
      <div className="md:col-span-3">
        <Label htmlFor={`${prefix}-street`}>Street Address</Label>
        <Input
          id={`${prefix}-street`}
          value={value.street}
          onChange={(e) => setValue({ ...value, street: e.target.value })}
        />
      </div>
      <div>
        <Label htmlFor={`${prefix}-city`}>City</Label>
        <Input
          id={`${prefix}-city`}
          value={value.city}
          onChange={(e) => setValue({ ...value, city: e.target.value })}
        />
      </div>
      <div>
        <Label htmlFor={`${prefix}-postCode`}>Post Code</Label>
        <Input
          id={`${prefix}-postCode`}
          value={value.postCode}
          onChange={(e) => setValue({ ...value, postCode: e.target.value })}
        />
      </div>
      <div>
        <Label htmlFor={`${prefix}-country`}>Country</Label>
        <Input
          id={`${prefix}-country`}
          value={value.country}
          onChange={(e) => setValue({ ...value, country: e.target.value })}
        />
      </div>
    </fieldset>
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white dark:bg-brand-3 rounded-lg shadow-md"
    >
      <h2 className="text-2xl font-bold mb-6 text-black dark:text-white">
        {invoice ? `Edit #${invoice.invoiceId}` : "New Invoice"}
      </h2>

      {renderAddress("Bill From", senderAddress, setSenderAddress, "sender")}

      <fieldset className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <legend className="text-brand-1 font-bold col-span-full mb-2">Bill To</legend>
        <div className="md:col-span-2">
          <Label htmlFor="clientName">Client&apos;s Name</Label>
          <Input
            id="clientName"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
          />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="clientEmail">Client&apos;s Email</Label>
          <Input
            id="clientEmail"
            type="email"
            value={clientEmail}
            onChange={(e) => setClientEmail(e.target.value)}
          />
        </div>
      </fieldset>

      {renderAddress("Client Address", clientAddress, setClientAddress, "client")}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <Label htmlFor="issueDate">Invoice Date</Label>
          <Input
            id="issueDate"
            type="date"
            value={issueDate}
            onChange={(e) => setIssueDate(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="paymentDue">Payment Due</Label>
          <Input
            id="paymentDue"
            type="date"
            value={paymentDue}
            onChange={(e) => setPaymentDue(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="paymentTerms">Payment Terms (Days)</Label>
          <Input
            id="paymentTerms"
            type="number"
            value={paymentTerms}
            onChange={(e) => setPaymentTerms(parseInt(e.target.value) || 0)}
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
        <div className="md:col-span-2">
          <Label htmlFor="description">Project Description</Label>
          <Input
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      </div>

      <h3 className="text-xl font-bold mb-4 text-black dark:text-white">
        Item List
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
            />
          </div>
          <div>
            <Label htmlFor={`itemQuantity-${index}`}>Qty.</Label>
            <Input
              id={`itemQuantity-${index}`}
              type="number"
              value={item.quantity}
              onChange={(e) =>
                handleItemChange(index, "quantity", parseFloat(e.target.value) || 0)
              }
            />
          </div>
          <div>
            <Label htmlFor={`itemPrice-${index}`}>Price</Label>
            <Input
              id={`itemPrice-${index}`}
              type="number"
              value={item.price}
              onChange={(e) =>
                handleItemChange(index, "price", parseFloat(e.target.value) || 0)
              }
            />
          </div>
          <div className="flex items-center gap-2">
            <p className="text-black dark:text-white">
              Total: £{item.total.toFixed(2)}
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
        + Add New Item
      </Button>

      <div className="flex justify-end gap-4">
        <Button type="button" variant="secondary" onClick={onClose}>
          {invoice ? "Cancel" : "Discard"}
        </Button>
        <Button type="submit">
          {invoice ? "Save Changes" : "Save & Send"}
        </Button>
      </div>
    </form>
  );
}
