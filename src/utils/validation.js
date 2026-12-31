export const validateEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());

export const validateUsername = (value) =>
  /^[A-Za-z0-9_.-]{3,20}$/.test(String(value).trim());

export const validateStudentName = (value) =>
  String(value).trim().length >= 2 &&
  String(value).trim().length <= 50 &&
  /^[A-Za-zÀ-ÿ .'-]+$/u.test(String(value).trim());

export const validateAge = (value) => {
  const age = Number(value);
  return Number.isInteger(age) && age >= 8 && age <= 14;
};

export const validatePassword = (value) =>
  String(value).length >= 6;

export const validateLogin = ({ identity, password }) => {
  const errors = {};
  const loginIdentity = String(identity || '').trim();

  if (!loginIdentity) {
    errors.identity = 'Enter your email or username.';
  } else if (loginIdentity.includes('@') && !validateEmail(loginIdentity)) {
    errors.identity = 'Enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Enter your password.';
  } else if (!validatePassword(password)) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateRegistration = ({
  name,
  username,
  email,
  age,
  password,
  confirmPassword,
}) => {
  const errors = {};

  if (!validateStudentName(name)) {
    errors.name = 'Enter a valid name between 2 and 50 characters.';
  }

  if (!validateUsername(username)) {
    errors.username =
      'Use 3–20 letters, numbers, dots, underscores or hyphens.';
  }

  if (!validateEmail(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!validateAge(age)) {
    errors.age = 'Age must be between 8 and 14.';
  }

  if (!validatePassword(password)) {
    errors.password = 'Password must be at least 6 characters.';
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Confirm your password.';
  } else if (confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
