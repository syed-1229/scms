import asyncHandler from "../utils/asyncHandler.js";

import announcementService from "../services/announcement.service.js";

const getAll = asyncHandler(async (req, res) => {
  const result = await announcementService.getAll(req.query, req.user);

  res.status(200).json({ success: true, data: result });
});

const getById = asyncHandler(async (req, res) => {
  const announcement = await announcementService.getById(req.params.id, req.user);

  res.status(200).json({ success: true, data: announcement });
});

const create = asyncHandler(async (req, res) => {
  const announcement = await announcementService.create(req.body, req.user);

  res.status(201).json({
    success: true,
    message: "Announcement published.",
    data: announcement,
  });
});

const update = asyncHandler(async (req, res) => {
  const announcement = await announcementService.update(
    req.params.id,
    req.body,
    req.user
  );

  res.status(200).json({
    success: true,
    message: "Announcement updated.",
    data: announcement,
  });
});

const remove = asyncHandler(async (req, res) => {
  const result = await announcementService.remove(req.params.id, req.user);

  res.status(200).json({ success: true, ...result });
});

export default {
  getAll,
  getById,
  create,
  update,
  remove,
};
