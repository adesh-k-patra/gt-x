import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTransactionSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get current user (mock authentication)
  app.get("/api/user", async (req, res) => {
    try {
      const user = await storage.getUser(1); // Mock user ID
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Team members API endpoint
  app.get("/api/admin/team", async (req, res) => {
    try {
      const organizationId = 1; // Mock organization ID
      const teamMembers = await storage.getTeamMembers(organizationId);
      res.json(teamMembers);
    } catch (error) {
      console.error('Team API error:', error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Dashboard API endpoint
  app.get("/api/admin/dashboard", async (req, res) => {
    try {
      const organizationId = 1; // Mock organization ID
      
      // Get all transactions for revenue calculation
      const transactions = await storage.getAllTransactions();
      const last7DaysRevenue = transactions
        .filter(t => {
          const transactionDate = new Date(t.createdAt);
          const sevenDaysAgo = new Date();
          sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
          return transactionDate >= sevenDaysAgo && t.type === 'deposit';
        })
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);

      // Get contracts data
      const contracts = await storage.getContractsByOrganization(organizationId);
      const activeContracts = contracts.filter(c => c.status === 'active').length;
      const expiringSoon = contracts.filter(c => {
        const endDate = c.endDate ? new Date(c.endDate) : null;
        const thirtyDaysFromNow = new Date();
        thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
        return endDate && endDate <= thirtyDaysFromNow && c.status === 'active';
      }).length;

      // Get goals data for verification queue
      const verificationQueue = await storage.getGoalVerificationQueue(organizationId);
      const pendingVerifications = verificationQueue.filter(v => v.status === 'pending').length;

      // Calculate metrics
      const criticalMetrics = {
        revenue: { 
          value: `$${last7DaysRevenue.toLocaleString()}`, 
          change: "+12.5%", // Calculate actual change in real implementation
          trend: "up" 
        },
        pendingPayments: { 
          value: "$45,800", // Calculate from actual payment data
          count: 18, 
          urgent: 5 
        },
        activeContracts: { 
          value: activeContracts, 
          expiringSoon: expiringSoon, 
          totalValue: "$1.2M" // Calculate from contract values
        },
        teamAttendance: { 
          value: "94%", // Calculate from attendance data
          present: 47, 
          absent: 3 
        },
      };

      res.json({
        criticalMetrics,
        pendingVerifications,
        recentTransactions: transactions.slice(0, 5)
      });
    } catch (error) {
      console.error('Dashboard API error:', error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get game items
  app.get("/api/game-items", async (req, res) => {
    try {
      const items: any[] = []; // Placeholder for game items
      res.json(items);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Process purchase
  app.post("/api/purchase", async (req, res) => {
    try {
      const { itemId, paymentMethod } = req.body;
      const userId = 1; // Mock user ID
      
      const user = await storage.getUser(userId);
      const item = null; // Placeholder for game item
      
      if (!user || !item) {
        return res.status(404).json({ message: "User or item not found" });
      }

      const currentBalance = parseFloat(user.balance || "0");
      const itemPrice = 100; // Mock item price

      if (paymentMethod === "wallet" && currentBalance < itemPrice) {
        return res.status(400).json({ message: "Insufficient balance" });
      }

      // Create transaction
      const transaction = await storage.createTransaction({
        organizationId: 1,
        userId,
        type: "purchase",
        amount: "100.00",
        description: "Game Item Purchase",
        status: "completed"
      });

      // Update user balance if paying with wallet
      if (paymentMethod === "wallet") {
        const newBalance = (currentBalance - itemPrice).toFixed(2);
        await storage.updateUserBalance(userId, newBalance);
      }

      res.json({
        success: true,
        transaction,
        message: "Purchase completed successfully"
      });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get transactions
  app.get("/api/transactions", async (req, res) => {
    try {
      const userId = 1; // Mock user ID
      const transactions = await storage.getTransactionsByUserId(userId);
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Add funds to wallet
  app.post("/api/wallet/add-funds", async (req, res) => {
    try {
      const { amount } = req.body;
      const userId = 1; // Mock user ID
      
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const currentBalance = parseFloat(user.balance || "0");
      const addAmount = parseFloat(amount);
      const newBalance = (currentBalance + addAmount).toFixed(2);

      await storage.updateUserBalance(userId, newBalance);

      // Create transaction
      await storage.createTransaction({
        organizationId: 1,
        userId,
        type: "deposit",
        amount: amount,
        description: "Wallet Top-up",
        status: "completed"
      });

      res.json({
        success: true,
        newBalance,
        message: "Funds added successfully"
      });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get payouts
  app.get("/api/payouts", async (req, res) => {
    try {
      const payouts: any[] = []; // Placeholder for payouts
      res.json(payouts);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Process payout
  app.post("/api/payouts/:id/process", async (req, res) => {
    try {
      const payoutId = parseInt(req.params.id);
      const payout = null; // Placeholder for payout update
      
      if (!payout) {
        return res.status(404).json({ message: "Payout not found" });
      }

      res.json({
        success: true,
        payout,
        message: "Payout processed successfully"
      });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get analytics data
  app.get("/api/analytics", async (req, res) => {
    try {
      const transactions = await storage.getAllTransactions();
      
      // Calculate revenue by month
      const revenueByMonth = transactions
        .filter(t => t.type === "purchase" && t.status === "completed")
        .reduce((acc, t) => {
          const month = t.createdAt.toISOString().slice(0, 7); // YYYY-MM
          acc[month] = (acc[month] || 0) + parseFloat(t.amount);
          return acc;
        }, {} as Record<string, number>);

      // Payment method distribution
      const paymentMethods = {
        wallet: 45,
        credit_card: 30,
        paypal: 15,
        mobile_wallet: 10
      };

      res.json({
        revenueByMonth,
        paymentMethods
      });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
