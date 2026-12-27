import Announcement from "../models/Announcement.js";

import ROLES from "../constants/roles.js";
import { requireFaculty } from "../helpers/currentProfile.js";
import { ApiError, validateObjectId } from "../utils/index.js";
import getPagination from "../utils/pagination.js";

const AUTHOR_FIELDS = "firstName lastName role";
const FACULTY_FIELDS = "employeeId firstName lastName";

const populateAuthor = (query) =>
  query
    .populate("createdBy", AUTHOR_FIELDS)
    .populate("faculty", FACULTY_FIELDS);

/*
|--------------------------------------------------------------------------
| Ownership — faculty may only change their own posts, admins any post
|--------------------------------------------------------------------------
*/

const canManage = (announcement, authUser) =>
  authUser.role === ROLES.ADMIN ||
  String(announcement.createdBy?._id || announcement.createdBy) === String(authUser.id);

const toResponse = (announcement, authUser) => {
  const data = announcement.toObject ? announcement.toObject() : announcement;

  return {
    ...data,
    id: data._id,
    canManage: canManage(data, authUser),
  };
};

/*
|--------------------------------------------------------------------------
| List
|--------------------------------------------------------------------------
| `mine=true` limits the list to the caller's own posts.
*/

const getAll = async (query = {}, authUser) => {
  const { page, limit, skip } = getPagination(query.page, query.limit);

  const filter = {};

  if (query.mine === "true") {
    filter.createdBy = authUser.id;
  }

  const [items, total] = await Promise.all([
    populateAuthor(Announcement.find(filter))
      .sort({ announcementDate: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),

    Announcement.countDocuments(filter),
  ]);

  return {
    items: items.map((item) => toResponse(item, authUser)),
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

/*
|--------------------------------------------------------------------------
| Get By Id
|--------------------------------------------------------------------------
*/

const findOrFail = async (id) => {
  validateObjectId(id, "Announcement");

  const announcement = await Announcement.findById(id);

  if (!announcement) {
    throw new ApiError(404, "Announcement not found.");
  }

  return announcement;
};

const getById = async (id, authUser) => {
  validateObjectId(id, "Announcement");

  const announcement = await populateAuthor(Announcement.findById(id)).lean();

  if (!announcement) {
    throw new ApiError(404, "Announcement not found.");
  }

  return toResponse(announcement, authUser);
};

/*
|--------------------------------------------------------------------------
| Create
|--------------------------------------------------------------------------
*/

const create = async (data, authUser) => {
  const faculty =
    authUser.role === ROLES.FACULTY ? await requireFaculty(authUser) : null;

  const announcement = await Announcement.create({
    title: data.title,
    content: data.content,
    announcementDate: data.announcementDate || Date.now(),
    createdBy: authUser.id,
    faculty: faculty?._id || null,
  });

  return getById(announcement._id, authUser);
};

/*
|--------------------------------------------------------------------------
| Update
|--------------------------------------------------------------------------
*/

const update = async (id, data, authUser) => {
  const announcement = await findOrFail(id);

  if (!canManage(announcement, authUser)) {
    throw new ApiError(403, "You can only edit your own announcements.");
  }

  announcement.title = data.title;
  announcement.content = data.content;

  if (data.announcementDate) {
    announcement.announcementDate = data.announcementDate;
  }

  await announcement.save();

  return getById(announcement._id, authUser);
};

/*
|--------------------------------------------------------------------------
| Delete
|--------------------------------------------------------------------------
*/

const remove = async (id, authUser) => {
  const announcement = await findOrFail(id);

  if (!canManage(announcement, authUser)) {
    throw new ApiError(403, "You can only delete your own announcements.");
  }

  await announcement.deleteOne();

  return { message: "Announcement deleted successfully." };
};

export default {
  getAll,
  getById,
  create,
  update,
  remove,
};
