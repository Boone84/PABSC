import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import { auth } from "express-oauth2-jwt-bearer";
import Stripe from "stripe";
import sgMail from "@sendgrid/mail";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

["STRIPE_SECRET_KEY","AUTH0_DOMAIN","AUTH0_AUDIENCE","SENDGRID_API_KEY"].forEach(k=>{
  if (!process.env[k]) { console.error(`Missing ${k}`); process.exit(1); }
});

const app = express();
const prisma = new PrismaClient();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// Static (favicon, simple root)
app.use(express.static(path.join(__dirname, "public")));
app.get("/", (_req, res) => res.send("PABSC API is running"));

// Middleware
app.use(cors({
  origin: [process.env.VITE_ORIGIN ?? "http://localhost:5173"],
  credentials: false,
}));
app.use(express.json());

// Auth0 JWT validator
const checkJwt = auth({
  audience: process.env.AUTH0_AUDIENCE,
  issuerBaseURL: `https://${process.env.AUTH0_DOMAIN}`,
});

// Health
app.get("/health", (_req, res) => res.json({ ok: true }));

// Public
app.get("/api/leagues", async (_req, res, next) => {
  try {
    const leagues = await prisma.league.findMany({ include: { teams: true } });
    res.json(leagues);
  } catch (err) { next(err); }
});

// Protected
app.get("/api/me", checkJwt, (req, res) => {
  res.json({ sub: req.auth.payload.sub });
});

app.post("/api/leagues", checkJwt, async (req, res, next) => {
  try {
    const { name, season } = req.body;
    const league = await prisma.league.create({ data: { name, season } });
    res.status(201).json({ league });
  } catch (err) { next(err); }
});

app.post("/api/email", async (req, res, next) => {
  try {
    const { to, subject, text } = req.body;
    await sgMail.send({ to, from: process.env.EMAIL_FROM, subject, text });
    res.json({ sent: true });
  } catch (err) { next(err); }
});

app.post("/api/checkout", checkJwt, async (_req, res, next) => {
  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [{
        price_data: {
          currency: "usd",
          product_data: { name: "League Fee" },
          unit_amount: 5000,
        },
        quantity: 1,
      }],
      success_url: "http://localhost:5173/success",
      cancel_url: "http://localhost:5173/cancel",
    });
    res.json({ id: session.id, url: session.url });
  } catch (err) { next(err); }
});

// 404
app.use((_req, res) => res.status(404).json({ error: "Not found" }));

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

// Start
const port = process.env.PORT || 5000;
const server = app.listen(port, () => console.log(`API on :${port}`));

// Graceful shutdown
["SIGINT","SIGTERM"].forEach(sig => {
  process.on(sig, async () => {
    server.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  });
});
