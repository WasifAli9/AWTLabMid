import { z } from "zod";

export const userModel = z.object({
  id: z.string().uuid(),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  role: z.enum(["customer", "supplier", "driver", "admin"]),
  password: z.string().min(6),
});

export const productModel = z.object({
  id: z.string().uuid(),
  supplierId: z.string().uuid(),
  fuelType: z.enum(["petrol", "diesel", "super"]),
  stock: z.number().nonnegative(),
  pricePerLitre: z.number().positive(),
});

export const orderModel = z.object({
  id: z.string().uuid(),
  customerId: z.string().uuid(),
  supplierId: z.string().uuid(),
  fuelType: z.enum(["petrol", "diesel", "super"]),
  quantityLitres: z.number().positive(),
  deliveryAddress: z.string().min(5),
  status: z.string(),
  totalAmount: z.number().nonnegative(),
});

export const deliveryModel = z.object({
  id: z.string().uuid(),
  orderId: z.string().uuid(),
  driverId: z.string().uuid(),
  status: z.string(),
  etaMinutes: z.number().nonnegative(),
  incident: z.any().nullable(),
});

export const paymentModel = z.object({
  id: z.string().uuid(),
  orderId: z.string().uuid(),
  status: z.string(),
  amount: z.number().nonnegative(),
});

export const validateSeedData = (db) => {
  db.users.forEach((u) => userModel.parse(u));
  db.products.forEach((p) => productModel.parse(p));
  db.orders.forEach((o) => orderModel.parse(o));
  db.deliveries.forEach((d) => deliveryModel.parse(d));
  db.payments.forEach((p) => paymentModel.parse(p));
};
