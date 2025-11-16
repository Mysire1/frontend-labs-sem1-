export const validateEmail = (email: string): boolean => {
  const emailRegexp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegexp.test(email);
};

export const validatePhoneNumber = (phone: string): boolean => {
  const phoneRegexp = /^\(\d{3}\)\s\d{3}-\d{4}$|^\+?[\d\s\-()]{10,}$/;
  return phoneRegexp.test(phone);
};

export const validateName = (name: string): boolean => {
  return name.trim().length > 0;
};

export const validateDateOfBirth = (date: string): boolean => {
  if (!date) return false;

  const birthDate = new Date(date);
  const today = new Date();

  if (birthDate > today) {
    return false;
  }

  const age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    return age - 1 >= 0;
  }

  return age >= 0;
};
