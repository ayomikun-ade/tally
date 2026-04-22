import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { address, invoiceItem, invoiceStatus } from "./schema";

const invoicePayload = v.object({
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
});

const ID_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function generateInvoiceId() {
  const l1 = ID_LETTERS[Math.floor(Math.random() * 26)];
  const l2 = ID_LETTERS[Math.floor(Math.random() * 26)];
  const digits = Math.floor(1000 + Math.random() * 9000).toString();
  return `${l1}${l2}${digits}`;
}

export const createInvoice = mutation({
  args: invoicePayload,
  handler: async (ctx, args) => {
    let invoiceId = generateInvoiceId();
    // Retry on the rare collision (~0.015% per attempt at zero rows).
    for (let i = 0; i < 5; i++) {
      const existing = await ctx.db
        .query("invoices")
        .withIndex("by_invoice_id", (q) => q.eq("invoiceId", invoiceId))
        .unique();
      if (!existing) break;
      invoiceId = generateInvoiceId();
    }
    return await ctx.db.insert("invoices", {
      ...args,
      invoiceId,
      createdAt: Date.now(),
    });
  },
});

export const getInvoices = query({
  args: {
    statuses: v.optional(v.array(invoiceStatus)),
  },
  handler: async (ctx, args) => {
    const rows = await ctx.db.query("invoices").collect();
    const filtered = args.statuses?.length
      ? rows.filter((r) => args.statuses!.includes(r.status))
      : rows;
    return filtered.sort((a, b) => b.createdAt - a.createdAt);
  },
});

export const getInvoiceById = query({
  args: { invoiceId: v.id("invoices") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.invoiceId);
  },
});

export const getInvoiceByInvoiceId = query({
  args: { invoiceId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("invoices")
      .withIndex("by_invoice_id", (q) => q.eq("invoiceId", args.invoiceId))
      .unique();
  },
});

export const markAsPaid = mutation({
  args: { invoiceId: v.id("invoices") },
  handler: async (ctx, args) => {
    const invoice = await ctx.db.get(args.invoiceId);
    if (!invoice) throw new Error("Invoice not found");
    if (invoice.status !== "pending") {
      throw new Error(
        `Only pending invoices can be marked as paid (current status: ${invoice.status})`
      );
    }
    await ctx.db.patch(args.invoiceId, { status: "paid" });
  },
});

export const updateInvoice = mutation({
  args: { invoiceId: v.id("invoices"), updatedFields: invoicePayload },
  handler: async (ctx, args) => {
    const existing = await ctx.db.get(args.invoiceId);
    if (!existing) throw new Error("Invoice not found");
    const from = existing.status;
    const to = args.updatedFields.status;
    if (from === "paid" && to !== "paid") {
      throw new Error("Paid invoices cannot be reverted to another status");
    }
    if (from === "draft" && to === "paid") {
      throw new Error("Drafts must be sent before they can be marked as paid");
    }
    await ctx.db.patch(args.invoiceId, args.updatedFields);
  },
});

export const deleteInvoice = mutation({
  args: { invoiceId: v.id("invoices") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.invoiceId);
  },
});
