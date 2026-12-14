const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");
const { signToken } = require("../utils/token");
const Provider = require("../models/provider");
const Student = require("../models/student");

const MODELS = { provider: Provider, student: Student };

const sendAuth = (res, statusCode, user, role) => {
  const token = signToken({ id: user._id, role });
  res.status(statusCode).json({
    success: true,
    token,
    role,
    user: user.toJSON(),
  });
};

// POST register (role: "provider" | "student")
const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, role } = req.body;
  const Model = MODELS[role];
  if (!Model) {
    throw new ApiError(400, "role must be 'provider' or 'student'.");
  }
  if (await Model.findOne({ email })) {
    throw new ApiError(409, "Email already in use.");
  }
  const account = await Model.create({ name, email, password, phone });
  sendAuth(res, 201, account, role);
});

// POST login
const login = asyncHandler(async (req, res) => {
  const { email, password, role } = req.body;
  const rolesToCheck = role ? [role] : ["student", "provider"];

  let account = null;
  let accountRole = null;
  for (const r of rolesToCheck) {
    const found = await MODELS[r].findOne({ email }).select("+password");
    if (found) {
      account = found;
      accountRole = r;
      break;
    }
  }

  if (!account || !(await account.comparePassword(password))) {
    throw new ApiError(401, "Invalid email or password.");
  }

  sendAuth(res, 200, account, accountRole);
});

// GET /api/auth/me
const me = asyncHandler(async (req, res) => {
  res.json({ success: true, role: req.role, user: req.user.toJSON() });
});

module.exports = { register, login, me };
