import { makeId } from "./src_utils.js";
import { validateSeedData } from "./models/entities.js";

const adminId = makeId();
const customerId = makeId();
const supplierId = makeId();
const driverId = makeId();
const productId = makeId();
const depotId = makeId();
const orderId = makeId();
const deliveryId = makeId();
const paymentId = makeId();

export const db = {
  users: [
    { id: adminId, name: "Admin", email: "admin@easyfuel.test", phone: "03000000000", role: "admin", password: "admin123" },
    { id: customerId, name: "Customer", email: "customer@easyfuel.test", phone: "03111111111", role: "customer", password: "customer123" },
    { id: supplierId, name: "Supplier", email: "supplier@easyfuel.test", phone: "03222222222", role: "supplier", password: "supplier123" },
    { id: driverId, name: "Driver", email: "driver@easyfuel.test", phone: "03333333333", role: "driver", password: "driver123" },
  ],
  authSessions: [],
  customerProfiles: [{ userId: customerId, addresses: [], favoriteSupplierIds: [supplierId] }],
  supplierProfiles: [{ userId: supplierId, businessName: "Fast Fuel Traders", available: true }],
  driverProfiles: [{ userId: driverId, available: true, location: "Islamabad", completedTrips: 0 }],
  products: [{ id: productId, supplierId, fuelType: "diesel", stock: 1000, pricePerLitre: 360 }],
  depots: [{ id: depotId, supplierId, name: "I-9 Depot", serviceArea: "Islamabad", prices: { diesel: 360, petrol: 340, super: 390 } }],
  orders: [{ id: orderId, customerId, supplierId, fuelType: "diesel", quantityLitres: 20, deliveryAddress: "House 12, Street 5, Islamabad", status: "pending", totalAmount: 7200 }],
  deliveries: [{ id: deliveryId, orderId, driverId, status: "assigned", etaMinutes: 30, incident: null }],
  payments: [{ id: paymentId, orderId, status: "pending", amount: 7200 }],
  notifications: [{ id: makeId(), userId: customerId, message: "Order created", read: false }],
  disputes: [],
};

export const seedIds = {
  adminId,
  customerId,
  supplierId,
  driverId,
  productId,
  depotId,
  orderId,
  deliveryId,
  paymentId,
};

validateSeedData(db);
