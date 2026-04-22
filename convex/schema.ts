import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export const invoiceStatus = v.union(
  v.literal("pending"),
  v.literal("paid"),
  v.literal("draft")
);

export const address = v.object({
  street: v.string(),
  city: v.string(),
  postCode: v.string(),
  country: v.string(),
});

export const invoiceItem = v.object({
  name: v.string(),
  quantity: v.number(),
  price: v.number(),
  total: v.number(),
});

export default defineSchema({
  invoices: defineTable({
    invoiceId: v.string(),
    clientName: v.string(),
    clientEmail: v.string(),
    senderAddress: address,
    clientAddress: address,
    issueDate: v.string(),
    paymentDue: v.string(),
    paymentTerms: v.number(),
    status: invoiceStatus,
    description: v.string(),
    items: v.array(invoiceItem),
    total: v.number(),
    createdAt: v.number(),
  })
    .index("by_invoice_id", ["invoiceId"])
    .index("by_status", ["status"])
    .index("by_created_at", ["createdAt"]),
});
