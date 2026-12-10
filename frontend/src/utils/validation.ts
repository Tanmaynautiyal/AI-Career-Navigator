import { MAX_UPLOAD_SIZE_MB, SUPPORTED_RESUME_EXTENSIONS } from "@/config/constants";

export function validateRequired(value: string, fieldName: string): string | null {
  return value.trim() ? null : `${fieldName} is required.`;
}

export function validateEmail(email: string): string | null {
  if (!email.trim()) return "Email is required.";
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email.trim()) ? null : "Enter a valid email address.";
}

export function validatePassword(password: string): string | null {
  if (!password) return "Password is required.";
  if (password.length < 8) return "Password must be at least 8 characters.";
  return null;
}

export function validateResumeFile(file: File | null): string | null {
  if (!file) return "Please select a resume file.";
  const lowerName = file.name.toLowerCase();
  const hasSupportedExt = SUPPORTED_RESUME_EXTENSIONS.some((ext) =>
    lowerName.endsWith(ext),
  );
  if (!hasSupportedExt) {
    return `Unsupported file format. Allowed: ${SUPPORTED_RESUME_EXTENSIONS.join(", ")}.`;
  }
  const maxBytes = MAX_UPLOAD_SIZE_MB * 1024 * 1024;
  if (file.size > maxBytes) {
    return `File exceeds the ${MAX_UPLOAD_SIZE_MB} MB limit.`;
  }
  if (file.size === 0) {
    return "The selected file is empty.";
  }
  return null;
}
