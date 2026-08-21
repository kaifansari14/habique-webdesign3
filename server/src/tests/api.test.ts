import mongoose from 'mongoose';
import { connectDatabase, closeDatabase } from '../config/database.js';
import { seedDatabase } from '../seed/index.js';
import { createApp } from '../app.js';
import { Express } from 'express';
import http from 'http';

interface TestResult {
  name: string;
  passed: boolean;
  error?: string;
}

const results: TestResult[] = [];

async function runTest(name: string, fn: (app: Express, serverUrl: string) => Promise<void>) {
  try {
    const app = createApp();
    const server = http.createServer(app);
    await new Promise<void>((resolve) => server.listen(0, resolve));
    const port = (server.address() as any).port;
    const serverUrl = `http://localhost:${port}/api`;

    await fn(app, serverUrl);

    await new Promise<void>((resolve) => server.close(() => resolve()));
    results.push({ name, passed: true });
    console.log(`  ✓ ${name}`);
  } catch (err: any) {
    results.push({ name, passed: false, error: err.message });
    console.error(`  ✗ ${name}: ${err.message}`);
  }
}

async function startSuite() {
  console.log('🧪 Starting Habique Architecture Test Suite...\n');
  await connectDatabase();
  await seedDatabase();

  let adminToken = '';

  // 1. Auth Tests
  await runTest('Admin Login with valid credentials', async (_app, url) => {
    const res = await fetch(`${url}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@habique.com',
        password: 'HabiqueAdmin@2026',
      }),
    });
    const data = (await res.json()) as any;
    if (!res.ok || !data.success || !data.data?.token) {
      throw new Error(`Login failed: ${data.message || res.statusText}`);
    }
    adminToken = data.data.token;
  });

  await runTest('Reject Login with invalid credentials', async (_app, url) => {
    const res = await fetch(`${url}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@habique.com',
        password: 'WrongPassword123',
      }),
    });
    if (res.status !== 401) {
      throw new Error(`Expected status 401, got ${res.status}`);
    }
  });

  // 2. Lead Tests
  await runTest('Create public lead with valid data', async (_app, url) => {
    const res = await fetch(`${url}/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Julian Montgomery',
        phone: '+15551234567',
        email: 'julian@example.com',
        projectType: 'Villa Architecture',
        location: 'Aspen, CO',
        area: 4500,
        budget: '$600,000+',
        message: 'Looking for turnkey architecture execution for mountain residence.',
        source: 'contact_form',
      }),
    });
    const data = (await res.json()) as any;
    if (!res.ok || !data.success) {
      throw new Error(`Lead creation failed: ${data.message}`);
    }
  });

  await runTest('Reject lead with invalid email format', async (_app, url) => {
    const res = await fetch(`${url}/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Invalid Test',
        phone: '+15550000000',
        email: 'not-an-email',
        projectType: 'Villa',
      }),
    });
    if (res.status !== 400) {
      throw new Error(`Expected validation failure (400), got ${res.status}`);
    }
  });

  // 3. Project API Tests
  await runTest('Fetch public projects with category filter', async (_app, url) => {
    const res = await fetch(`${url}/projects?category=Villas`);
    const data = (await res.json()) as any;
    if (!res.ok || !data.success || !Array.isArray(data.data)) {
      throw new Error('Failed to fetch projects');
    }
    if (data.data.length === 0) {
      throw new Error('Expected at least 1 villa project in seeded database');
    }
  });

  await runTest('Fetch project by slug', async (_app, url) => {
    const res = await fetch(`${url}/projects/the-monolith-pavilion`);
    const data = (await res.json()) as any;
    if (!res.ok || !data.success || data.data.project.slug !== 'the-monolith-pavilion') {
      throw new Error('Failed to fetch project by slug');
    }
  });

  // 4. AI Generation Concept Test
  await runTest('Generate AI interior concept via provider abstraction', async (_app, url) => {
    const res = await fetch(`${url}/ai/generations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        inputImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200',
        roomType: 'Living Room',
        style: 'Japandi',
        colourPreference: 'Warm Neutrals',
        prompt: 'Emphasize fluted timber and indirect architectural cove lighting.',
      }),
    });
    const data = (await res.json()) as any;
    if (!res.ok || !data.success || !data.data.resultImage) {
      throw new Error(`AI generation failed: ${data.message}`);
    }
  });

  // 5. Site Settings Test
  await runTest('Fetch public site settings', async (_app, url) => {
    const res = await fetch(`${url}/settings`);
    const data = (await res.json()) as any;
    if (!res.ok || !data.success || !data.data.brandName) {
      throw new Error('Failed to fetch site settings');
    }
  });

  console.log('\n=========================================');
  console.log(`📊 Test Summary: ${results.filter((r) => r.passed).length}/${results.length} passed.`);
  console.log('=========================================\n');

  await closeDatabase();
  process.exit(results.every((r) => r.passed) ? 0 : 1);
}

startSuite();
