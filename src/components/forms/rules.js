export const rules = {
  name: { required: 'Name is required', minLength: { value: 2, message: 'Name is too short' } },
  email: { required: 'Email is required', pattern: { value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/, message: 'Enter a valid email address' } },
  phone: { required: 'Phone is required', pattern: { value: /^[0-9+\-\s()]{7,18}$/, message: 'Enter a valid phone number' } },
};
