const mongoose = require('mongoose');
const request = require('supertest');
const app = require('../src/app');
const Task = require('../src/models/Task');

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_TEST_URI, {
    serverSelectionTimeoutMS: 10000,
    runtimeAdapters: {
      os: require('node:os')
    }
  });
}, 30000);

afterEach(async () => {
  await Task.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();
});

describe('GET /api/health', () => {
  it('returns 200 and status ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('GET /api/tasks', () => {
  it('returns an empty array when there are no tasks', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('returns all tasks', async () => {
    await Task.create([{ title: 'Task A' }, { title: 'Task B' }]);
    const res = await request(app).get('/api/tasks');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
  });
});

describe('POST /api/tasks', () => {
  it('creates a valid task', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'Write tests', description: 'with jest' });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe('Write tests');
    expect(res.body.completed).toBe(false);
    expect(res.body._id).toBeDefined();
    expect(res.body.createdAt).toBeDefined();
  });

  it('rejects a task without a title', async () => {
    const res = await request(app).post('/api/tasks').send({ description: 'no title' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Validation failed');
  });
});

describe('GET /api/tasks/:id', () => {
  it('returns a task by ID', async () => {
    const task = await Task.create({ title: 'Find me' });
    const res = await request(app).get(`/api/tasks/${task._id}`);
    expect(res.status).toBe(200);
    expect(res.body.title).toBe('Find me');
  });

  it('returns 400 for an invalid ID', async () => {
    const res = await request(app).get('/api/tasks/abc');
    expect(res.status).toBe(400);
  });

  it('returns 404 for a non-existing task', async () => {
    const res = await request(app).get('/api/tasks/507f1f77bcf86cd799439011');
    expect(res.status).toBe(404);
  });
});

describe('PUT /api/tasks/:id', () => {
  it('updates a task and keeps untouched fields', async () => {
    const task = await Task.create({ title: 'Old title' });
    const res = await request(app).put(`/api/tasks/${task._id}`).send({ completed: true });
    expect(res.status).toBe(200);
    expect(res.body.completed).toBe(true);
    expect(res.body.title).toBe('Old title');
  });

  it('returns 400 for an invalid ID', async () => {
    const res = await request(app).put('/api/tasks/abc').send({ completed: true });
    expect(res.status).toBe(400);
  });

  it('returns 404 for a non-existing task', async () => {
    const res = await request(app)
      .put('/api/tasks/507f1f77bcf86cd799439011')
      .send({ completed: true });
    expect(res.status).toBe(404);
  });
});

describe('DELETE /api/tasks/:id', () => {
  it('deletes a task', async () => {
    const task = await Task.create({ title: 'Delete me' });
    const res = await request(app).delete(`/api/tasks/${task._id}`);
    expect(res.status).toBe(200);
    expect(await Task.findById(task._id)).toBeNull();
  });

  it('returns 400 for an invalid ID', async () => {
    const res = await request(app).delete('/api/tasks/abc');
    expect(res.status).toBe(400);
  });

  it('returns 404 for a non-existing task', async () => {
    const res = await request(app).delete('/api/tasks/507f1f77bcf86cd799439011');
    expect(res.status).toBe(404);
  });
});
// describe('Intentional Failure Test', () => {
//   it('should fail intentionally', () => {
//     expect(1).toBe(2);
//   });
// });