export type FormErrors = Partial<
  Record<"name" | "email" | "phone" | "occasion" | "date" | "design", string>
>;

export type EnquiryInput = {
  name: string;
  email: string;
  phone: string;
  occasion: string;
  date: string;
  design: string;
};

/** Returns today's date in local YYYY-MM-DD format so date comparisons never suffer UTC offset skew. */
export function getLocalTodayIso(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Validates custom cake enquiry fields and returns field-level error messages. */
export function validateEnquiry(input: EnquiryInput, todayIso = getLocalTodayIso()): FormErrors {
  const next: FormErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const phone = input.phone.trim();
  const occasion = input.occasion.trim();
  const date = input.date.trim();
  const design = input.design.trim();

  if (name.length < 2) {
    next.name = "Please enter your name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    next.email = "Please enter a valid email address.";
  }
  if (phone !== "") {
    const digits = phone.replace(/\D/g, "");
    if (!/^[+\d][\d\s()-]*$/.test(phone) || digits.length < 7 || digits.length > 15) {
      next.phone = "Please enter a valid phone number.";
    }
  }
  if (occasion === "") {
    next.occasion = "Please tell us the occasion.";
  }
  if (date === "") {
    next.date = "Please choose a preferred date.";
  } else if (date < todayIso) {
    next.date = "Please choose today or a future date.";
  }
  if (design.length < 10) {
    next.design = "Please describe your design (at least 10 characters).";
  }

  return next;
}
