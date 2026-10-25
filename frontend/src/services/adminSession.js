
let adminToken = null;

export const setAdminToken = (token) => {
  adminToken = token;
};

export const getAdminToken = () => adminToken;

export const clearAdminToken = () => {
  adminToken = null;
};
