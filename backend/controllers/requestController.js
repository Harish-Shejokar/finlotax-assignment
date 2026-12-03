// CONTROLLER for service requests: the URLs (slugs) AND the code that handles them.
// Each handler reads the request, calls the service, and sends the response.
// No SQL and no business rules here.
// routes/index.js mounts this at /api/requests, so '/' below means /api/requests.
const express = require('express');
const router = express.Router();
const requestService = require('../services/requestService');

// GET /api/requests            (optional: ?search=...&status=...&service_type=...)
router.get('/', async (req, res, next) => {
  try {
    // req.query holds everything after the ? in the URL
    const requests = await requestService.getAllRequests(req.query);
    res.json(requests); // status 200 is the default
  } catch (error) {
    next(error); // pass the error to utils/errorHandler.js
  }
});

// GET /api/requests/:id   (req.params.id is the :id from the URL)
router.get('/:id', async (req, res, next) => {
  try {
    const request = await requestService.getRequestById(req.params.id);
    res.json(request);
  } catch (error) {
    next(error);
  }
});

// POST /api/requests
router.post('/', async (req, res, next) => {
  try {
    const newRequest = await requestService.createRequest(req.body);
    res.status(201).json(newRequest); // 201 = Created
  } catch (error) {
    next(error);
  }
});

// PUT /api/requests/:id
router.put('/:id', async (req, res, next) => {
  try {
    const updated = await requestService.updateRequest(req.params.id, req.body);
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/requests/:id
router.delete('/:id', async (req, res, next) => {
  try {
    await requestService.deleteRequest(req.params.id);
    res.json({ message: 'Request deleted' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
