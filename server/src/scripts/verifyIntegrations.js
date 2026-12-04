import mongoose from 'mongoose';
import env from '../config/env.js';
import { connectDatabase, disconnectDatabase } from '../config/db.js';
import MembershipPlan from '../models/MembershipPlan.js';
import { createRazorpayOrder } from '../services/razorpayService.js';

async function verify() {
  try {
    await connectDatabase();
    const dbName = mongoose.connection.name;
    const plans = await MembershipPlan.find().sort({ displayOrder: 1 });
    console.log(`ATLAS_DB: ${dbName}`);
    console.log(`PLANS_COUNT: ${plans.length}`);

    // Safe isolated CRUD smoke test
    const col = mongoose.connection.db.collection('_batch4_smoke_test');
    const ins = await col.insertOne({ marker: 'smoke', createdAt: new Date() });
    const found = await col.findOne({ _id: ins.insertedId });
    await col.updateOne({ _id: ins.insertedId }, { $set: { updated: true } });
    await col.deleteOne({ _id: ins.insertedId });
    console.log(`CRUD_SMOKE_OK: ${Boolean(found)}`);

    // Transaction support check
    const session = await mongoose.startSession();
    let txOk = false;
    await session.withTransaction(async () => {
      txOk = true;
    });
    await session.endSession();
    console.log(`TX_SUPPORT_OK: ${txOk}`);

    // Real Razorpay Test Mode order creation (low-value ₹1 = 100 paise)
    const rzOrder = await createRazorpayOrder({
      amountPaise: 100,
      currency: 'INR',
      receipt: `rf_smoke_${Date.now()}`,
      notes: { purpose: 'batch4_integration_smoke_check' },
    });
    console.log(
      `RAZORPAY_TEST_ORDER_CREATED: ${rzOrder.id} (amount=${rzOrder.amount}, currency=${rzOrder.currency}, status=${rzOrder.status})`
    );
  } catch (err) {
    console.error('INTEGRATION_CHECK_FAILED:', err.message);
    process.exitCode = 1;
  } finally {
    await disconnectDatabase();
  }
}

verify();
