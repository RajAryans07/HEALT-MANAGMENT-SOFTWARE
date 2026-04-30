import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { createClient } from "npm:@supabase/supabase-js";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-ef65071b/health", (c) => {
  return c.json({ status: "ok" });
});

// Sign up endpoint
app.post("/make-server-ef65071b/signup", async (c) => {
  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );
    
    const body = await c.req.json();
    const { email, password, name, age, gender, phone, height, weight, diseases } = body;
    
    // Create user account
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, age, gender, phone },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });
    
    if (authError) {
      console.error('Sign up error:', authError);
      return c.json({ error: `Failed to create user account: ${authError.message}` }, 400);
    }
    
    // Store user profile in KV store
    const userId = authData.user.id;
    await kv.set(`user:${userId}:profile`, {
      name,
      age,
      gender,
      email,
      phone,
      height,
      weight,
      diseases: diseases || '',
      createdAt: new Date().toISOString()
    });
    
    return c.json({ success: true, userId });
  } catch (error) {
    console.error('Sign up error:', error);
    return c.json({ error: `Sign up failed: ${error}` }, 500);
  }
});

// Get user profile
app.get("/make-server-ef65071b/profile", async (c) => {
  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_ANON_KEY') || '',
    );
    
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized: No access token provided' }, 401);
    }
    
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    if (!user || error) {
      console.error('Auth error:', error);
      return c.json({ error: 'Unauthorized: Invalid access token' }, 401);
    }
    
    const profile = await kv.get(`user:${user.id}:profile`);
    return c.json({ profile });
  } catch (error) {
    console.error('Get profile error:', error);
    return c.json({ error: `Failed to get profile: ${error}` }, 500);
  }
});

// Update health metrics (steps, water, calories, sleep)
app.post("/make-server-ef65071b/metrics", async (c) => {
  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_ANON_KEY') || '',
    );
    
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized: No access token provided' }, 401);
    }
    
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    if (!user || error) {
      console.error('Auth error:', error);
      return c.json({ error: 'Unauthorized: Invalid access token' }, 401);
    }
    
    const body = await c.req.json();
    const date = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    
    // Store metrics for today
    await kv.set(`user:${user.id}:metrics:${date}`, {
      steps: body.steps || 0,
      water: body.water || 0,
      calories: body.calories || 0,
      sleep: body.sleep || 0,
      date
    });
    
    return c.json({ success: true });
  } catch (error) {
    console.error('Update metrics error:', error);
    return c.json({ error: `Failed to update metrics: ${error}` }, 500);
  }
});

// Get today's metrics
app.get("/make-server-ef65071b/metrics", async (c) => {
  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_ANON_KEY') || '',
    );
    
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    if (!accessToken) {
      return c.json({ error: 'Unauthorized: No access token provided' }, 401);
    }
    
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    if (!user || error) {
      console.error('Auth error:', error);
      return c.json({ error: 'Unauthorized: Invalid access token' }, 401);
    }
    
    const date = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const metrics = await kv.get(`user:${user.id}:metrics:${date}`);
    
    return c.json({ metrics: metrics || { steps: 0, water: 0, calories: 0, sleep: 0 } });
  } catch (error) {
    console.error('Get metrics error:', error);
    return c.json({ error: `Failed to get metrics: ${error}` }, 500);
  }
});

Deno.serve(app.fetch);