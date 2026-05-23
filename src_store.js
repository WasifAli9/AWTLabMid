import mongoose from "mongoose";
import { makeId } from "./helper.js";

const baseOptions = { versionKey: false };
const asDoc = { ...baseOptions, collection: undefined };

const userSchema = new mongoose.Schema(
  { id: { type: String, unique: true }, name: String, email: { type: String, unique: true }, phone: String, role: String, password: String },
  { ...asDoc, collection: "users" },
);
const authSessionSchema = new mongoose.Schema(
  { id: { type: String, unique: true }, userId: String, refreshToken: { type: String, unique: true } },
  { ...asDoc, collection: "authSessions" },
);
const customerProfileSchema = new mongoose.Schema(
  { userId: { type: String, unique: true }, addresses: [{ id: String, text: String }], favoriteSupplierIds: [String] },
  { ...asDoc, collection: "customerProfiles" },
);
const supplierProfileSchema = new mongoose.Schema(
  { userId: { type: String, unique: true }, businessName: String, available: Boolean },
  { ...asDoc, collection: "supplierProfiles" },
);
const driverProfileSchema = new mongoose.Schema(
  { userId: { type: String, unique: true }, available: Boolean, location: String, completedTrips: Number },
  { ...asDoc, collection: "driverProfiles" },
);
const productSchema = new mongoose.Schema(
  { id: { type: String, unique: true }, supplierId: String, fuelType: String, stock: Number, pricePerLitre: Number },
  { ...asDoc, collection: "products" },
);
const depotSchema = new mongoose.Schema(
  { id: { type: String, unique: true }, supplierId: String, name: String, serviceArea: String, prices: { diesel: Number, petrol: Number, super: Number } },
  { ...asDoc, collection: "depots" },
);
const orderSchema = new mongoose.Schema(
  { id: { type: String, unique: true }, customerId: String, supplierId: String, fuelType: String, quantityLitres: Number, deliveryAddress: String, status: String, totalAmount: Number },
  { ...asDoc, collection: "orders" },
);
const deliverySchema = new mongoose.Schema(
  { id: { type: String, unique: true }, orderId: String, driverId: String, status: String, etaMinutes: Number, incident: mongoose.Schema.Types.Mixed },
  { ...asDoc, collection: "deliveries" },
);
const paymentSchema = new mongoose.Schema(
  { id: { type: String, unique: true }, orderId: String, status: String, amount: Number },
  { ...asDoc, collection: "payments" },
);
const notificationSchema = new mongoose.Schema(
  { id: { type: String, unique: true }, userId: String, message: String, read: Boolean },
  { ...asDoc, collection: "notifications" },
);
const disputeSchema = new mongoose.Schema(
  { id: { type: String, unique: true }, status: { type: String, default: "open" }, details: mongoose.Schema.Types.Mixed },
  { ...asDoc, collection: "disputes" },
);

export const db = {
  users: mongoose.models.User || mongoose.model("User", userSchema),
  authSessions: mongoose.models.AuthSession || mongoose.model("AuthSession", authSessionSchema),
  customerProfiles: mongoose.models.CustomerProfile || mongoose.model("CustomerProfile", customerProfileSchema),
  supplierProfiles: mongoose.models.SupplierProfile || mongoose.model("SupplierProfile", supplierProfileSchema),
  driverProfiles: mongoose.models.DriverProfile || mongoose.model("DriverProfile", driverProfileSchema),
  products: mongoose.models.Product || mongoose.model("Product", productSchema),
  depots: mongoose.models.Depot || mongoose.model("Depot", depotSchema),
  orders: mongoose.models.Order || mongoose.model("Order", orderSchema),
  deliveries: mongoose.models.Delivery || mongoose.model("Delivery", deliverySchema),
  payments: mongoose.models.Payment || mongoose.model("Payment", paymentSchema),
  notifications: mongoose.models.Notification || mongoose.model("Notification", notificationSchema),
  disputes: mongoose.models.Dispute || mongoose.model("Dispute", disputeSchema),
};

export const seedDatabase = async () => {
  const usersCount = await db.users.countDocuments();
  if (usersCount > 0) return;

  const adminId = makeId();
  const customerId = makeId();
  const supplierId = makeId();
  const driverId = makeId();
  const productId = makeId();
  const depotId = makeId();
  const orderId = makeId();
  const deliveryId = makeId();
  const paymentId = makeId();

  await db.users.insertMany([
    { id: adminId, name: "Admin", email: "admin@easyfuel.test", phone: "03000000000", role: "admin", password: "admin123" },
    { id: customerId, name: "Customer", email: "customer@easyfuel.test", phone: "03111111111", role: "customer", password: "customer123" },
    { id: supplierId, name: "Supplier", email: "supplier@easyfuel.test", phone: "03222222222", role: "supplier", password: "supplier123" },
    { id: driverId, name: "Driver", email: "driver@easyfuel.test", phone: "03333333333", role: "driver", password: "driver123" },
  ]);

  await db.customerProfiles.create({ userId: customerId, addresses: [], favoriteSupplierIds: [supplierId] });
  await db.supplierProfiles.create({ userId: supplierId, businessName: "Fast Fuel Traders", available: true });
  await db.driverProfiles.create({ userId: driverId, available: true, location: "Islamabad", completedTrips: 0 });
  await db.products.create({ id: productId, supplierId, fuelType: "diesel", stock: 1000, pricePerLitre: 360 });
  await db.depots.create({ id: depotId, supplierId, name: "I-9 Depot", serviceArea: "Islamabad", prices: { diesel: 360, petrol: 340, super: 390 } });
  await db.orders.create({
    id: orderId,
    customerId,
    supplierId,
    fuelType: "diesel",
    quantityLitres: 20,
    deliveryAddress: "House 12, Street 5, Islamabad",
    status: "pending",
    totalAmount: 7200,
  });
  await db.deliveries.create({ id: deliveryId, orderId, driverId, status: "assigned", etaMinutes: 30, incident: null });
  await db.payments.create({ id: paymentId, orderId, status: "pending", amount: 7200 });
  await db.notifications.create({ id: makeId(), userId: customerId, message: "Order created", read: false });
};
