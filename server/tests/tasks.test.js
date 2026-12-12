import { before, after, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import request from "supertest";
import app from "../src/app.js";
import Task from "../src/models/Task.js";

let mongo;

before(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
});
after(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});
beforeEach(async () => Task.deleteMany({}));

test("creates a task and returns it", async () => {
  const response = await request(app).post("/api/tasks").send({ title: "Ship feature", priority: "high" });
  assert.equal(response.status, 201);
  assert.equal(response.body.data.title, "Ship feature");
  assert.equal((await Task.countDocuments()), 1);
});

test("rejects an invalid title", async () => {
  const response = await request(app).post("/api/tasks").send({ title: "x" });
  assert.equal(response.status, 400);
});

test("filters tasks by status", async () => {
  await Task.create([{ title: "Open task", status: "todo" }, { title: "Finished task", status: "done" }]);
  const response = await request(app).get("/api/tasks?status=done");
  assert.equal(response.status, 200);
  assert.equal(response.body.data.length, 1);
  assert.equal(response.body.data[0].title, "Finished task");
});

test("updates and deletes a task", async () => {
  const task = await Task.create({ title: "Initial title" });
  const updated = await request(app).patch(`/api/tasks/${task.id}`).send({ status: "done" });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.data.status, "done");
  const deleted = await request(app).delete(`/api/tasks/${task.id}`);
  assert.equal(deleted.status, 200);
  assert.equal(await Task.countDocuments(), 0);
});

test("returns 400 for malformed ids", async () => {
  const response = await request(app).get("/api/tasks/not-an-id");
  assert.equal(response.status, 400);
});
