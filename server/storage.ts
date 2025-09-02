import { 
  type User, 
  type InsertUser, 
  type PickupRequest, 
  type InsertPickupRequest,
  type Order,
  type InsertOrder,
  type Notification,
  type InsertNotification,
  type JobPosting,
  type InsertJobPosting
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  getUsersByRole(role: string): Promise<User[]>;

  // Pickup Requests
  createPickupRequest(request: InsertPickupRequest): Promise<PickupRequest>;
  getPickupRequestsByUser(userId: string): Promise<PickupRequest[]>;
  getPickupRequestsByCollector(collectorId: string): Promise<PickupRequest[]>;
  getAllPickupRequests(): Promise<PickupRequest[]>;
  updatePickupRequest(id: string, updates: Partial<PickupRequest>): Promise<PickupRequest | undefined>;

  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
  getOrdersByUser(userId: string): Promise<Order[]>;
  getAllOrders(): Promise<Order[]>;
  updateOrder(id: string, updates: Partial<Order>): Promise<Order | undefined>;

  // Notifications
  createNotification(notification: InsertNotification): Promise<Notification>;
  getNotificationsByUser(userId: string): Promise<Notification[]>;
  markNotificationAsRead(id: string): Promise<void>;

  // Job Postings
  createJobPosting(job: InsertJobPosting): Promise<JobPosting>;
  getAllJobPostings(): Promise<JobPosting[]>;
  getJobPostingsByEmployer(employerId: string): Promise<JobPosting[]>;
  updateJobPosting(id: string, updates: Partial<JobPosting>): Promise<JobPosting | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private pickupRequests: Map<string, PickupRequest>;
  private orders: Map<string, Order>;
  private notifications: Map<string, Notification>;
  private jobPostings: Map<string, JobPosting>;

  constructor() {
    this.users = new Map();
    this.pickupRequests = new Map();
    this.orders = new Map();
    this.notifications = new Map();
    this.jobPostings = new Map();

    // Create admin user
    const adminId = randomUUID();
    const adminUser: User = {
      id: adminId,
      username: "admin",
      email: "admin@waste2wealth.com",
      password: "admin123", // In production, this should be hashed
      role: "admin",
      firstName: "System",
      lastName: "Administrator",
      phone: "+1234567890",
      address: "System Address",
      isVerified: true,
      createdAt: new Date(),
    };
    this.users.set(adminId, adminUser);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser,
      id,
      role: insertUser.role ?? "normal",
      address: insertUser.address ?? null,
      phone: insertUser.phone ?? null,
      isVerified: false,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async getUsersByRole(role: string): Promise<User[]> {
    return Array.from(this.users.values()).filter(user => user.role === role);
  }

  async createPickupRequest(insertRequest: InsertPickupRequest): Promise<PickupRequest> {
    const id = randomUUID();
    const request: PickupRequest = {
      ...insertRequest,
      id,
      notes: insertRequest.notes ?? null,
      status: "pending",
      collectorId: null,
      createdAt: new Date()
    };
    this.pickupRequests.set(id, request);
    return request;
  }

  async getPickupRequestsByUser(userId: string): Promise<PickupRequest[]> {
    return Array.from(this.pickupRequests.values()).filter(req => req.userId === userId);
  }

  async getPickupRequestsByCollector(collectorId: string): Promise<PickupRequest[]> {
    return Array.from(this.pickupRequests.values()).filter(req => req.collectorId === collectorId);
  }

  async getAllPickupRequests(): Promise<PickupRequest[]> {
    return Array.from(this.pickupRequests.values());
  }

  async updatePickupRequest(id: string, updates: Partial<PickupRequest>): Promise<PickupRequest | undefined> {
    const request = this.pickupRequests.get(id);
    if (!request) return undefined;
    const updatedRequest = { ...request, ...updates };
    this.pickupRequests.set(id, updatedRequest);
    return updatedRequest;
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = {
      ...insertOrder,
      id,
      description: insertOrder.description ?? null,
      images: insertOrder.images ?? null,
      status: "pending",
      createdAt: new Date()
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrdersByUser(userId: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(order => 
      order.sellerId === userId || order.buyerId === userId
    );
  }

  async getAllOrders(): Promise<Order[]> {
    return Array.from(this.orders.values());
  }

  async updateOrder(id: string, updates: Partial<Order>): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;
    const updatedOrder = { ...order, ...updates };
    this.orders.set(id, updatedOrder);
    return updatedOrder;
  }

  async createNotification(insertNotification: InsertNotification): Promise<Notification> {
    const id = randomUUID();
    const notification: Notification = {
      ...insertNotification,
      id,
      isRead: false,
      createdAt: new Date()
    };
    this.notifications.set(id, notification);
    return notification;
  }

  async getNotificationsByUser(userId: string): Promise<Notification[]> {
    return Array.from(this.notifications.values()).filter(notif => notif.userId === userId);
  }

  async markNotificationAsRead(id: string): Promise<void> {
    const notification = this.notifications.get(id);
    if (notification) {
      notification.isRead = true;
      this.notifications.set(id, notification);
    }
  }

  async createJobPosting(insertJob: InsertJobPosting): Promise<JobPosting> {
    const id = randomUUID();
    const job: JobPosting = {
      ...insertJob,
      id,
      salary: insertJob.salary ?? null,
      requirements: insertJob.requirements ?? null,
      status: "active",
      createdAt: new Date()
    };
    this.jobPostings.set(id, job);
    return job;
  }

  async getAllJobPostings(): Promise<JobPosting[]> {
    return Array.from(this.jobPostings.values());
  }

  async getJobPostingsByEmployer(employerId: string): Promise<JobPosting[]> {
    return Array.from(this.jobPostings.values()).filter(job => job.employerId === employerId);
  }

  async updateJobPosting(id: string, updates: Partial<JobPosting>): Promise<JobPosting | undefined> {
    const job = this.jobPostings.get(id);
    if (!job) return undefined;
    const updatedJob = { ...job, ...updates };
    this.jobPostings.set(id, updatedJob);
    return updatedJob;
  }
}

export const storage = new MemStorage();
