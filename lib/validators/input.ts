import DOMPurify from 'isomorphic-dompurify';

export function sanitizeString(
  input: string,
  maxLength: number = 1000
): string {
  if (typeof input !== "string") {
    throw new Error("Input must be a string");
  }

  // More comprehensive XSS prevention using DOMPurify
  const cleaned = DOMPurify.sanitize(input, { 
    ALLOWED_TAGS: [], // No HTML tags allowed
    ALLOWED_ATTR: [] // No attributes allowed
  });

  return cleaned
    .trim()
    .slice(0, maxLength)
    .replace(/[<>'"&]/g, (match) => {
      const htmlEntities: { [key: string]: string } = {
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#x27;',
        '&': '&amp;'
      };
      return htmlEntities[match] || match;
    })
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '')
    .replace(/data:/gi, '') // Prevent data URLs
    .replace(/vbscript:/gi, ''); // Prevent VBScript
}

export function sanitizeHtml(input: string, maxLength: number = 5000): string {
  if (typeof input !== "string") {
    throw new Error("Input must be a string");
  }

  // Allow only safe HTML tags for rich text
  const cleaned = DOMPurify.sanitize(input, {
    ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'u', 'ol', 'ul', 'li'],
    ALLOWED_ATTR: [],
    FORBID_ATTR: ['style', 'class', 'id'],
    FORBID_TAGS: ['script', 'object', 'embed', 'link', 'style', 'iframe'],
  });

  return cleaned.slice(0, maxLength);
}

export function validatePhoneNumber(phone: string): string {
  if (typeof phone !== "string") {
    throw new Error("Phone number must be a string");
  }
  
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length < 10 || cleaned.length > 15) {
    throw new Error("Phone number must be between 10-15 digits");
  }
  
  // Additional validation for Indonesian phone numbers
  if (!cleaned.match(/^(08|62|0)/)) {
    throw new Error("Invalid Indonesian phone number format");
  }
  
  return cleaned;
}

export function validateEmail(email: string): string {
  if (typeof email !== "string") {
    throw new Error("Email must be a string");
  }
  
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  
  if (!emailRegex.test(email)) {
    throw new Error("Invalid email format");
  }

  if (email.length > 254) {
    throw new Error("Email address too long");
  }
  
  return email.toLowerCase().trim();
}

export function validateDate(dateString: string): Date {
  if (typeof dateString !== "string") {
    throw new Error("Date must be a string");
  }
  
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    throw new Error("Invalid date format");
  }

  // Validate reasonable date range (not too far in past/future)
  const now = new Date();
  const minDate = new Date(now.getFullYear() - 10, 0, 1);
  const maxDate = new Date(now.getFullYear() + 10, 11, 31);

  if (date < minDate || date > maxDate) {
    throw new Error("Date must be within reasonable range");
  }
  
  return date;
}

export function validateId(id: unknown): string {
  if (typeof id !== "string") {
    throw new Error("ID must be a string");
  }

  // More strict ID validation for Prisma CUID
  if (!/^c[a-z0-9]{24}$/.test(id)) {
    throw new Error("Invalid ID format");
  }

  return id;
}

export function validatePrice(price: unknown): number {
  const priceNumber = parseFloat(String(price));

  if (isNaN(priceNumber)) {
    throw new Error("Price must be a number");
  }

  if (priceNumber < 0) {
    throw new Error("Price cannot be negative");
  }

  if (priceNumber > 1000000000) { // 1 billion limit
    throw new Error("Price exceeds maximum allowed value");
  }

  return Math.round(priceNumber * 100) / 100;
}

export function validateArray<T>(arr: unknown, maxLength: number = 100): T[] {
  if (!Array.isArray(arr)) {
    throw new Error("Input must be an array");
  }

  if (arr.length > maxLength) {
    throw new Error(`Array exceeds maximum length of ${maxLength}`);
  }

  return arr as T[];
}

export function validateFileUpload(file: {
  size: number;
  type: string;
  name: string;
}): void {
  const maxSize = 10 * 1024 * 1024; // 10MB
  const allowedTypes = [
    'image/jpeg',
    'image/jpg', 
    'image/png',
    'image/webp'
  ];

  if (file.size > maxSize) {
    throw new Error("File size exceeds 10MB limit");
  }

  if (!allowedTypes.includes(file.type)) {
    throw new Error("Invalid file type. Only JPEG, PNG, and WebP are allowed");
  }

  // Validate file extension matches MIME type
  const extension = file.name.split('.').pop()?.toLowerCase();
  const typeExtensionMap: Record<string, string[]> = {
    'image/jpeg': ['jpg', 'jpeg'],
    'image/png': ['png'],
    'image/webp': ['webp']
  };

  const validExtensions = typeExtensionMap[file.type] || [];
  if (!extension || !validExtensions.includes(extension)) {
    throw new Error("File extension does not match file type");
  }
}

export function validateBase64Image(base64: string): void {
  if (typeof base64 !== "string") {
    throw new Error("Base64 data must be a string");
  }

  // Check if it's a valid data URL
  const dataUrlRegex = /^data:image\/(jpeg|jpg|png|webp);base64,/;
  if (!dataUrlRegex.test(base64)) {
    throw new Error("Invalid image data URL format");
  }

  // Check base64 size (approximate file size)
  const base64Data = base64.split(',')[1];
  const sizeInBytes = (base64Data.length * 3) / 4;
  const maxSize = 10 * 1024 * 1024; // 10MB

  if (sizeInBytes > maxSize) {
    throw new Error("Image size exceeds 10MB limit");
  }
}

// SQL Injection prevention for raw queries
export function escapeSqlString(input: string): string {
  return input.replace(/'/g, "''").replace(/\\/g, "\\\\");
}

// Validate JSON input
export function validateJson(input: unknown): any {
  if (typeof input === 'string') {
    try {
      return JSON.parse(input);
    } catch {
      throw new Error("Invalid JSON format");
    }
  }
  return input;
}
