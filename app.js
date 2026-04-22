import express from "express";
import cors from "cors";
import { config } from "./src_config.js";
import { handleErrors, handleNotFound, requestContext, requestLogger, sanitize } from "./src_middleware.js";
import adminRoutes from "./routes/admin.routes.js";
import authRoutes from "./routes/auth.routes.js";
import customersRoutes from "./routes/customers.routes.js";
import deliveriesRoutes from "./routes/deliveries.routes.js";
import depotsRoutes from "./routes/depots.routes.js";
import driversRoutes from "./routes/drivers.routes.js";
import notificationsRoutes from "./routes/notifications.routes.js";
import ordersRoutes from "./routes/orders.routes.js";
import paymentsRoutes from "./routes/payments.routes.js";
import productsRoutes from "./routes/products.routes.js";
import suppliersRoutes from "./routes/suppliers.routes.js";
import usersRoutes from "./routes/users.routes.js";

const app = express();

app.use(requestContext);
app.use(requestLogger);
app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());
app.use(sanitize);

app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/customers", customersRoutes);
app.use("/api/suppliers", suppliersRoutes);
app.use("/api/drivers", driversRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/depots", depotsRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/deliveries", deliveriesRoutes);
app.use("/api/payments", paymentsRoutes);
app.use("/api/notifications", notificationsRoutes);
app.use("/api/admin", adminRoutes);

app.use(handleNotFound);
app.use(handleErrors);

export { app };
