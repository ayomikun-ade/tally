import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Schema for an invoice item
const invoiceItem = v.object({
  name: v.string(),
  quantity: v.number(),
  price: v.number(),
  total: v.number(),
});

// Schema for an invoice
const invoiceSchema = v.object({
  clientName: v.string(),
  clientEmail: v.string(),
  senderAddress: v.string(),
  clientAddress: v.string(),
  paymentDue: v.string(), // Date string
  paymentTerms: v.number(), // e.g., 30 for Net 30
  status: v.union(v.literal("pending"), v.literal("paid"), v.literal("draft")),
  description: v.string(),
  items: v.array(invoiceItem),
  total: v.number(),
});

// Create Invoice
export const createInvoice = mutation({
  args: invoiceSchema,
  handler: async (ctx, args) => {
    const invoiceId = await ctx.db.insert("invoices", args);
    return invoiceId;
  },
});

// Get all Invoices
export const getInvoices = query({
  handler: async (ctx) => {
    return await ctx.db.query("invoices").collect();
  },
});

// Get Invoice by ID
export const getInvoiceById = query({
  args: { invoiceId: v.id("invoices") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.invoiceId);
  },
});

// Update Invoice
export const updateInvoice = mutation({
  args: { invoiceId: v.id("invoices"), updatedFields: invoiceSchema },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.invoiceId, args.updatedFields);
  },
});

// Delete Invoice
export const deleteInvoice = mutation({
  args: { invoiceId: v.id("invoices") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.invoiceId);
  },
});
