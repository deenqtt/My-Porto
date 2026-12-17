import type { ContactPayload, ContactValidation } from './types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME = 100;
const MAX_EMAIL = 200;
const MAX_SUBJECT = 200;
const MAX_MESSAGE = 2000;

export function sanitizeSubject(subject: string): string {
  return subject.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
}

export function sanitizeContactPayload(data: ContactPayload): ContactPayload {
  return {
    name: data.name.trim(),
    email: data.email.trim(),
    subject: sanitizeSubject(data.subject),
    message: data.message.trim(),
  };
}

export function validateContact(data: unknown): ContactValidation {
  const errors: ContactValidation['errors'] = {};

  if (!data || typeof data !== 'object') {
    return { valid: false, errors: { name: 'Invalid request body.' } };
  }

  const { name, email, subject, message } = data as Record<string, unknown>;

  if (typeof name !== 'string' || !name.trim()) {
    errors.name = 'Name is required.';
  } else if (name.trim().length > MAX_NAME) {
    errors.name = `Name must be ${MAX_NAME} characters or fewer.`;
  }

  if (typeof email !== 'string' || !email.trim()) {
    errors.email = 'Email is required.';
  } else if (email.trim().length > MAX_EMAIL) {
    errors.email = `Email must be ${MAX_EMAIL} characters or fewer.`;
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (typeof subject !== 'string' || !sanitizeSubject(subject)) {
    errors.subject = 'Subject is required.';
  } else if (sanitizeSubject(subject).length > MAX_SUBJECT) {
    errors.subject = `Subject must be ${MAX_SUBJECT} characters or fewer.`;
  }

  if (typeof message !== 'string' || !message.trim()) {
    errors.message = 'Message is required.';
  } else if (message.trim().length > MAX_MESSAGE) {
    errors.message = `Message must be ${MAX_MESSAGE} characters or fewer.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
