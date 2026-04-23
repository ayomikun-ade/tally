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
import { DatePicker } from "./ui/date-picker";
import { toast } from "sonner";
import type { Id } from "../../convex/_generated/dataModel";
import { Trash2 } from "lucide-react";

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

const emptyAddress: Address = {
  street: "",
  city: "",
  postCode: "",
  country: "",
};
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Record<string, string>;

interface InvoiceFormProps {
  invoice?: Invoice;
  onClose: () => void;
}

function FieldLabel({
  htmlFor,
  children,
  error,
  srOnlyFromSm,
}: {
  htmlFor: string;
  children: React.ReactNode;
  error?: string;
  srOnlyFromSm?: boolean;
}) {
  return (
    <div
      className={
        srOnlyFromSm
          ? "flex items-center justify-between mb-2 sm:sr-only"
          : "flex items-center justify-between mb-2"
      }
    >
      <Label
        htmlFor={htmlFor}
        className={
          error ? "text-brand-9" : "text-brand-7 dark:text-brand-5 font-medium"
        }
      >
        {children}
      </Label>
      {error && (
        <span id={`${htmlFor}-error`} className="text-xs text-brand-9">
          {error}
        </span>
      )}
    </div>
  );
}

export function InvoiceForm({ invoice, onClose }: InvoiceFormProps) {
  const createInvoice = useMutation(api.invoices.createInvoice);
  const updateInvoice = useMutation(api.invoices.updateInvoice);

  const [clientName, setClientName] = useState(invoice?.clientName ?? "");
  const [clientEmail, setClientEmail] = useState(invoice?.clientEmail ?? "");
  const [senderAddress, setSenderAddress] = useState<Address>(
    invoice?.senderAddress ?? emptyAddress,
  );
  const [clientAddress, setClientAddress] = useState<Address>(
    invoice?.clientAddress ?? emptyAddress,
  );
  const [issueDate, setIssueDate] = useState(invoice?.issueDate ?? "");
  const [paymentDue, setPaymentDue] = useState(invoice?.paymentDue ?? "");
  const [paymentTerms, setPaymentTerms] = useState(invoice?.paymentTerms ?? 30);
  const [description, setDescription] = useState(invoice?.description ?? "");
  const [items, setItems] = useState<InvoiceItem[]>(
    invoice?.items ?? [{ name: "", quantity: 1, price: 0, total: 0 }],
  );
  const [errors, setErrors] = useState<Errors>({});

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.total, 0),
    [items],
  );

  const isEditingDraft = invoice?.status === "draft";
  const isEditing = !!invoice;

  const handleItemChange = (
    index: number,
    field: keyof InvoiceItem,
    value: string | number,
  ) => {
    const newItems = [...items];
    const item = { ...newItems[index], [field]: value };
    item.total = item.quantity * item.price;
    newItems[index] = item;
    setItems(newItems);
  };

  const addItem = () =>
    setItems([...items, { name: "", quantity: 1, price: 0, total: 0 }]);

  const removeItem = (index: number) =>
    setItems(items.filter((_, i) => i !== index));

  const validate = (): Errors => {
    const e: Errors = {};
    if (!clientName.trim()) e.clientName = "can't be empty";
    if (!clientEmail.trim()) e.clientEmail = "can't be empty";
    else if (!emailRegex.test(clientEmail)) e.clientEmail = "invalid email";
    if (!senderAddress.street.trim())
      e["senderAddress.street"] = "can't be empty";
    if (!senderAddress.city.trim()) e["senderAddress.city"] = "can't be empty";
    if (!senderAddress.postCode.trim())
      e["senderAddress.postCode"] = "can't be empty";
    if (!senderAddress.country.trim())
      e["senderAddress.country"] = "can't be empty";
    if (!clientAddress.street.trim())
      e["clientAddress.street"] = "can't be empty";
    if (!clientAddress.city.trim()) e["clientAddress.city"] = "can't be empty";
    if (!clientAddress.postCode.trim())
      e["clientAddress.postCode"] = "can't be empty";
    if (!clientAddress.country.trim())
      e["clientAddress.country"] = "can't be empty";
    if (!issueDate) e.issueDate = "can't be empty";
    if (!paymentDue) e.paymentDue = "can't be empty";
    if (!description.trim()) e.description = "can't be empty";
    if (items.length === 0) e.items = "An item must be added";
    items.forEach((item, i) => {
      if (!item.name.trim()) e[`items.${i}.name`] = "can't be empty";
      if (item.quantity <= 0) e[`items.${i}.quantity`] = "must be positive";
      if (item.price < 0) e[`items.${i}.price`] = "must be positive";
    });
    return e;
  };

  const submit = async (status: InvoiceStatus) => {
    const payload = {
      clientName,
      clientEmail,
      senderAddress,
      clientAddress,
      issueDate,
      paymentDue,
      paymentTerms,
      status,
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
        toast.success(status === "draft" ? "Draft saved" : "Invoice sent");
      }
      onClose();
    } catch (error) {
      console.error("Error saving invoice:", error);
      toast.error("Failed to save invoice");
    }
  };

  const handleSaveDraft = () => {
    setErrors({});
    submit("draft");
  };

  const handleSendOrSaveChanges = async () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    // Editing draft → promote to pending. Editing pending/paid → preserve status.
    const nextStatus: InvoiceStatus = isEditing
      ? isEditingDraft
        ? "pending"
        : invoice!.status
      : "pending";
    submit(nextStatus);
  };

  const renderAddress = (
    title: string,
    value: Address,
    setValue: (v: Address) => void,
    prefix: "senderAddress" | "clientAddress",
  ) => (
    <fieldset className="mb-6">
      <legend className="text-brand-1 font-bold mb-4">{title}</legend>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-3">
          <FieldLabel
            htmlFor={`${prefix}.street`}
            error={errors[`${prefix}.street`]}
          >
            Street Address
          </FieldLabel>
          <Input
            id={`${prefix}.street`}
            value={value.street}
            onChange={(e) => setValue({ ...value, street: e.target.value })}
            aria-invalid={!!errors[`${prefix}.street`]}
            aria-describedby={
              errors[`${prefix}.street`] ? `${prefix}.street-error` : undefined
            }
          />
        </div>
        <div>
          <FieldLabel
            htmlFor={`${prefix}.city`}
            error={errors[`${prefix}.city`]}
          >
            City
          </FieldLabel>
          <Input
            id={`${prefix}.city`}
            value={value.city}
            onChange={(e) => setValue({ ...value, city: e.target.value })}
            aria-invalid={!!errors[`${prefix}.city`]}
            aria-describedby={
              errors[`${prefix}.city`] ? `${prefix}.city-error` : undefined
            }
          />
        </div>
        <div>
          <FieldLabel
            htmlFor={`${prefix}.postCode`}
            error={errors[`${prefix}.postCode`]}
          >
            Post Code
          </FieldLabel>
          <Input
            id={`${prefix}.postCode`}
            value={value.postCode}
            onChange={(e) => setValue({ ...value, postCode: e.target.value })}
            aria-invalid={!!errors[`${prefix}.postCode`]}
            aria-describedby={
              errors[`${prefix}.postCode`]
                ? `${prefix}.postCode-error`
                : undefined
            }
          />
        </div>
        <div>
          <FieldLabel
            htmlFor={`${prefix}.country`}
            error={errors[`${prefix}.country`]}
          >
            Country
          </FieldLabel>
          <Input
            id={`${prefix}.country`}
            value={value.country}
            onChange={(e) => setValue({ ...value, country: e.target.value })}
            aria-invalid={!!errors[`${prefix}.country`]}
            aria-describedby={
              errors[`${prefix}.country`]
                ? `${prefix}.country-error`
                : undefined
            }
          />
        </div>
      </div>
    </fieldset>
  );

  const hasItemErrors = items.some((_, i) =>
    ["name", "quantity", "price"].some((k) => errors[`items.${i}.${k}`]),
  );
  const showSummary =
    Object.keys(errors).length > 0 &&
    (hasItemErrors || Object.keys(errors).some((k) => !k.startsWith("items.")));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSendOrSaveChanges();
      }}
      noValidate
      className="p-6 md:p-8 bg-white dark:bg-brand-12 rounded-lg"
    >
      <h2 className="text-2xl font-bold mb-6 text-black dark:text-white">
        {invoice ? (
          <>
            Edit <span className="text-brand-7">#</span>
            {invoice.invoiceId}
          </>
        ) : (
          "New Invoice"
        )}
      </h2>

      {renderAddress(
        "Bill From",
        senderAddress,
        setSenderAddress,
        "senderAddress",
      )}

      <fieldset className="mb-6">
        <legend className="text-brand-1 font-bold mb-4">Bill To</legend>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <FieldLabel htmlFor="clientName" error={errors.clientName}>
              Client&apos;s Name
            </FieldLabel>
            <Input
              id="clientName"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              aria-invalid={!!errors.clientName}
              aria-describedby={
                errors.clientName ? "clientName-error" : undefined
              }
            />
          </div>
          <div>
            <FieldLabel htmlFor="clientEmail" error={errors.clientEmail}>
              Client&apos;s Email
            </FieldLabel>
            <Input
              id="clientEmail"
              type="email"
              value={clientEmail}
              onChange={(e) => setClientEmail(e.target.value)}
              aria-invalid={!!errors.clientEmail}
              aria-describedby={
                errors.clientEmail ? "clientEmail-error" : undefined
              }
            />
          </div>
        </div>
      </fieldset>

      {renderAddress(
        "Client Address",
        clientAddress,
        setClientAddress,
        "clientAddress",
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <FieldLabel htmlFor="issueDate" error={errors.issueDate}>
            Invoice Date
          </FieldLabel>
          <DatePicker
            id="issueDate"
            value={issueDate}
            onChange={setIssueDate}
            aria-invalid={!!errors.issueDate}
            aria-describedby={errors.issueDate ? "issueDate-error" : undefined}
          />
        </div>
        <div>
          <FieldLabel htmlFor="paymentDue" error={errors.paymentDue}>
            Payment Due
          </FieldLabel>
          <DatePicker
            id="paymentDue"
            value={paymentDue}
            onChange={setPaymentDue}
            aria-invalid={!!errors.paymentDue}
            aria-describedby={
              errors.paymentDue ? "paymentDue-error" : undefined
            }
          />
        </div>
        <div>
          <FieldLabel htmlFor="paymentTerms">Payment Terms</FieldLabel>
          <Select
            value={String(paymentTerms)}
            onValueChange={(v) => setPaymentTerms(parseInt(v))}
          >
            <SelectTrigger id="paymentTerms">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Net 1 Day</SelectItem>
              <SelectItem value="7">Net 7 Days</SelectItem>
              <SelectItem value="14">Net 14 Days</SelectItem>
              <SelectItem value="30">Net 30 Days</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="md:col-span-2">
          <FieldLabel htmlFor="description" error={errors.description}>
            Project Description
          </FieldLabel>
          <Input
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            aria-invalid={!!errors.description}
            aria-describedby={
              errors.description ? "description-error" : undefined
            }
          />
        </div>
      </div>

      <h3 className="text-xl font-bold mb-4 text-brand-6">Item List</h3>

      <div
        aria-hidden
        className="hidden sm:grid gap-4 grid-cols-[1fr_60px_100px_80px_auto] mb-4 text-brand-7 dark:text-brand-5 font-medium text-xs"
      >
        <span>Item Name</span>
        <span className="text-left">Qty.</span>
        <span className="text-left">Price</span>
        <span className="text-center">Total</span>
        <span className="w-4" />
      </div>

      <div className="flex flex-col gap-6 mb-6">
        {items.map((item, index) => (
          <div
            key={index}
            className="grid gap-4 items-end grid-cols-[1fr_1fr_1fr_auto] sm:grid-cols-[1fr_60px_100px_80px_auto]"
          >
            <div className="col-span-full sm:col-span-1">
              <FieldLabel
                htmlFor={`itemName-${index}`}
                error={errors[`items.${index}.name`]}
                srOnlyFromSm
              >
                Item Name
              </FieldLabel>
              <Input
                id={`itemName-${index}`}
                value={item.name}
                onChange={(e) =>
                  handleItemChange(index, "name", e.target.value)
                }
                aria-invalid={!!errors[`items.${index}.name`]}
              />
            </div>
            <div>
              <FieldLabel htmlFor={`itemQuantity-${index}`} srOnlyFromSm>
                Qty.
              </FieldLabel>
              <Input
                id={`itemQuantity-${index}`}
                type="number"
                min="0"
                value={item.quantity}
                onChange={(e) =>
                  handleItemChange(
                    index,
                    "quantity",
                    parseFloat(e.target.value) || 0,
                  )
                }
                aria-invalid={!!errors[`items.${index}.quantity`]}
                className="px-2 text-center"
              />
            </div>
            <div>
              <FieldLabel htmlFor={`itemPrice-${index}`} srOnlyFromSm>
                Price
              </FieldLabel>
              <Input
                id={`itemPrice-${index}`}
                type="number"
                min="0"
                step="0.01"
                value={item.price}
                onChange={(e) =>
                  handleItemChange(
                    index,
                    "price",
                    parseFloat(e.target.value) || 0,
                  )
                }
                aria-invalid={!!errors[`items.${index}.price`]}
                className="px-3 text-right"
              />
            </div>
            <div>
              <FieldLabel htmlFor={`itemTotal-${index}`} srOnlyFromSm>
                Total
              </FieldLabel>
              <p
                id={`itemTotal-${index}`}
                className="h-12 flex items-center justify-end text-brand-6 dark:text-brand-5 font-bold"
              >
                {item.total.toFixed(2)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => removeItem(index)}
              aria-label={`Remove ${item.name || "item"}`}
              className="h-12 flex items-center justify-center text-brand-6 hover:text-brand-9 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
      <Button
        type="button"
        variant="secondary"
        onClick={addItem}
        className="w-full mb-6"
      >
        + Add New Item
      </Button>

      {showSummary && (
        <div
          role="alert"
          aria-live="polite"
          className="text-xs text-brand-9 font-bold mb-6"
        >
          {Object.keys(errors).some((k) => !k.startsWith("items.")) && (
            <p>- All fields must be added</p>
          )}
          {(errors.items || hasItemErrors) && <p>- An item must be added</p>}
        </div>
      )}

      <div className="flex items-center justify-between gap-2">
        <Button
          type="button"
          variant="secondary"
          onClick={onClose}
          className="px-4 md:px-6"
        >
          {isEditing ? "Cancel" : "Discard"}
        </Button>
        <div className="flex items-center gap-2">
          {!isEditing && (
            <Button
              type="button"
              variant="tertiary"
              onClick={handleSaveDraft}
              className="px-4 md:px-6"
            >
              Save as Draft
            </Button>
          )}
          <Button type="submit" className="px-4 md:px-6">
            {isEditing ? "Save Changes" : "Save & Send"}
          </Button>
        </div>
      </div>
    </form>
  );
}
