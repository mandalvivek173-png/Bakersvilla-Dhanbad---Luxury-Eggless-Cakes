import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";

const app = express();
const PORT = 3000;
const CUSTOMERS_FILE = path.join(process.cwd(), 'customers.json');

app.use(express.json());

// Helper to read/write customers
const getCustomers = () => {
  if (!fs.existsSync(CUSTOMERS_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(CUSTOMERS_FILE, 'utf-8'));
  } catch (e) {
    return [];
  }
};

const saveCustomers = (customers: any[]) => {
  fs.writeFileSync(CUSTOMERS_FILE, JSON.stringify(customers, null, 2));
};

// API Routes
app.get("/api/customers", (req, res) => {
  const customers = getCustomers();
  
  // Apply "Google Sheets" logic on the fly
  const processed = customers.map((c: any) => {
    const phone = c.phone;
    const allOrders = customers.filter((o: any) => o.phone === phone);
    const orderCount = allOrders.length;
    const totalSpent = allOrders.reduce((acc: number, o: any) => acc + (o.amount || 0), 0);
    
    // Find if this is the first order for this phone number (by date)
    const sortedOrders = [...allOrders].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const isFirstOrder = sortedOrders[0]?.id === c.id;

    return {
      ...c,
      orderCount,
      isFirstOrder: isFirstOrder ? "Yes" : "No",
      eligible: isFirstOrder ? "Eligible" : "Not Eligible",
      totalSpent
    };
  });

  res.json(processed);
});

app.get("/api/check-phone/:phone", (req, res) => {
  const { phone } = req.params;
  const customers = getCustomers();
  const exists = customers.some((c: any) => c.phone === phone);
  res.json({ exists });
});

app.post("/api/orders", (req, res) => {
  const { name, phone, amount, items } = req.body;
  if (!name || !phone || !amount) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const customers = getCustomers();
  const newOrder = {
    id: Date.now().toString(),
    name,
    phone,
    date: new Date().toISOString(),
    amount,
    items,
    notes: ""
  };

  customers.push(newOrder);
  saveCustomers(customers);
  res.json(newOrder);
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
