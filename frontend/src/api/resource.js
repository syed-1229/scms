import client from "./client";

export function createResource(path) {
  return {
    list: (params = {}) =>
      client.get(path, { params }).then((res) => res.data.data),

    get: (id) => client.get(`${path}/${id}`).then((res) => res.data.data),

    create: (payload) =>
      client.post(path, payload).then((res) => res.data.data),

    update: (id, payload) =>
      client.put(`${path}/${id}`, payload).then((res) => res.data.data),

    remove: (id) => client.delete(`${path}/${id}`).then((res) => res.data.data),
  };
}

export default createResource;
