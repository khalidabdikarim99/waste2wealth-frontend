import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertPickupRequestSchema, insertOrderSchema, insertNotificationSchema, insertJobPostingSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await storage.getUserByEmail(email);
      
      if (!user || user.password !== password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      res.json({ user: { ...user, password: undefined } });
    } catch (error) {
      res.status(500).json({ message: "Login failed" });
    }
  });

  app.post("/api/signup", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      const user = await storage.createUser(userData);
      res.status(201).json({ user: { ...user, password: undefined } });
    } catch (error) {
      res.status(400).json({ message: "Registration failed" });
    }
  });

  // User routes
  app.get("/api/users", async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      const sanitizedUsers = users.map(user => ({ ...user, password: undefined }));
      res.json(sanitizedUsers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch users" });
    }
  });

  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json({ ...user, password: undefined });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  app.put("/api/users/:id", async (req, res) => {
    try {
      const updates = req.body;
      const user = await storage.updateUser(req.params.id, updates);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json({ ...user, password: undefined });
    } catch (error) {
      res.status(500).json({ message: "Failed to update user" });
    }
  });

  // Pickup routes
  app.post("/api/pickup", async (req, res) => {
    try {
      const requestData = insertPickupRequestSchema.parse(req.body);
      const pickupRequest = await storage.createPickupRequest(requestData);
      res.status(201).json(pickupRequest);
    } catch (error) {
      res.status(400).json({ message: "Failed to create pickup request" });
    }
  });

  app.get("/api/pickup", async (req, res) => {
    try {
      const { userId, collectorId } = req.query;
      let requests;
      
      if (userId) {
        requests = await storage.getPickupRequestsByUser(userId as string);
      } else if (collectorId) {
        requests = await storage.getPickupRequestsByCollector(collectorId as string);
      } else {
        requests = await storage.getAllPickupRequests();
      }
      
      res.json(requests);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch pickup requests" });
    }
  });

  app.put("/api/pickup/:id", async (req, res) => {
    try {
      const updates = req.body;
      const request = await storage.updatePickupRequest(req.params.id, updates);
      if (!request) {
        return res.status(404).json({ message: "Pickup request not found" });
      }
      res.json(request);
    } catch (error) {
      res.status(500).json({ message: "Failed to update pickup request" });
    }
  });

  // Order routes
  app.post("/api/orders", async (req, res) => {
    try {
      const orderData = insertOrderSchema.parse(req.body);
      const order = await storage.createOrder(orderData);
      res.status(201).json(order);
    } catch (error) {
      res.status(400).json({ message: "Failed to create order" });
    }
  });

  app.get("/api/orders", async (req, res) => {
    try {
      const { userId } = req.query;
      let orders;
      
      if (userId) {
        orders = await storage.getOrdersByUser(userId as string);
      } else {
        orders = await storage.getAllOrders();
      }
      
      res.json(orders);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  app.put("/api/orders/:id", async (req, res) => {
    try {
      const updates = req.body;
      const order = await storage.updateOrder(req.params.id, updates);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ message: "Failed to update order" });
    }
  });

  // Notification routes
  app.post("/api/notifications", async (req, res) => {
    try {
      const notificationData = insertNotificationSchema.parse(req.body);
      const notification = await storage.createNotification(notificationData);
      res.status(201).json(notification);
    } catch (error) {
      res.status(400).json({ message: "Failed to create notification" });
    }
  });

  app.get("/api/notifications", async (req, res) => {
    try {
      const { userId } = req.query;
      if (!userId) {
        return res.status(400).json({ message: "userId is required" });
      }
      
      const notifications = await storage.getNotificationsByUser(userId as string);
      res.json(notifications);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch notifications" });
    }
  });

  app.put("/api/notifications/:id/read", async (req, res) => {
    try {
      await storage.markNotificationAsRead(req.params.id);
      res.json({ message: "Notification marked as read" });
    } catch (error) {
      res.status(500).json({ message: "Failed to mark notification as read" });
    }
  });

  // Job posting routes
  app.post("/api/jobs", async (req, res) => {
    try {
      const jobData = insertJobPostingSchema.parse(req.body);
      const job = await storage.createJobPosting(jobData);
      res.status(201).json(job);
    } catch (error) {
      res.status(400).json({ message: "Failed to create job posting" });
    }
  });

  app.get("/api/jobs", async (req, res) => {
    try {
      const { employerId } = req.query;
      let jobs;
      
      if (employerId) {
        jobs = await storage.getJobPostingsByEmployer(employerId as string);
      } else {
        jobs = await storage.getAllJobPostings();
      }
      
      res.json(jobs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch job postings" });
    }
  });

  app.put("/api/jobs/:id", async (req, res) => {
    try {
      const updates = req.body;
      const job = await storage.updateJobPosting(req.params.id, updates);
      if (!job) {
        return res.status(404).json({ message: "Job posting not found" });
      }
      res.json(job);
    } catch (error) {
      res.status(500).json({ message: "Failed to update job posting" });
    }
  });

  // Admin routes
  app.get("/api/admin/overview", async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      const pickups = await storage.getAllPickupRequests();
      const orders = await storage.getAllOrders();
      const jobs = await storage.getAllJobPostings();

      const overview = {
        totalUsers: users.length,
        usersByRole: {
          normal: users.filter(u => u.role === 'normal').length,
          collector: users.filter(u => u.role === 'collector').length,
          recycler: users.filter(u => u.role === 'recycler').length,
          employer: users.filter(u => u.role === 'employer').length,
        },
        activePickups: pickups.filter(p => p.status !== 'completed').length,
        totalOrders: orders.length,
        activeJobs: jobs.filter(j => j.status === 'active').length,
        monthlyRevenue: orders.reduce((sum, order) => sum + (order.price || 0), 0) / 100, // Convert cents to dollars
      };

      res.json(overview);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch admin overview" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
