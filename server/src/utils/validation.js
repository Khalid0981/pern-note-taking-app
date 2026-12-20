const MAX_TITLE_LENGTH = 255;
const MAX_CONTENT_LENGTH = 10000;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 255;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 72;
const MAX_INT4 = 2147483647;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const parseNoteId = (rawId) => {
    if (typeof rawId !== "string" || !/^\d+$/.test(rawId)) {
        return null;
    }
    const id = Number(rawId);
    if (!Number.isSafeInteger(id) || id <= 0 || id > MAX_INT4) {
        return null;
    }
    return id;
};

export const validateNoteInput = (body) => {
    const { title, content } = body ?? {};

    if (typeof title !== "string" || typeof content !== "string") {
        return { error: "Title and content must be non-empty strings" };
    }

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle || !trimmedContent) {
        return { error: "Title and content are required" };
    }

    if (trimmedTitle.length > MAX_TITLE_LENGTH) {
        return { error: `Title must be ${MAX_TITLE_LENGTH} characters or fewer` };
    }

    if (trimmedContent.length > MAX_CONTENT_LENGTH) {
        return { error: `Content must be ${MAX_CONTENT_LENGTH} characters or fewer` };
    }

    return { title: trimmedTitle, content: trimmedContent };
};

export const validateRegisterInput = (body) => {
    const { name, email, password } = body ?? {};

    if (typeof name !== "string" || typeof email !== "string" || typeof password !== "string") {
        return { error: "Name, email, and password are required" };
    }

    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!trimmedName || !normalizedEmail || !password) {
        return { error: "Name, email, and password are required" };
    }

    if (trimmedName.length > MAX_NAME_LENGTH) {
        return { error: `Name must be ${MAX_NAME_LENGTH} characters or fewer` };
    }

    if (normalizedEmail.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(normalizedEmail)) {
        return { error: "Please provide a valid email address" };
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
        return { error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters` };
    }

    if (Buffer.byteLength(password, "utf8") > MAX_PASSWORD_LENGTH) {
        return { error: `Password must be ${MAX_PASSWORD_LENGTH} bytes or fewer` };
    }

    return { name: trimmedName, email: normalizedEmail, password };
};

export const validateLoginInput = (body) => {
    const { email, password } = body ?? {};

    if (typeof email !== "string" || typeof password !== "string") {
        return { error: "Email and password are required" };
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
        return { error: "Email and password are required" };
    }

    return { email: normalizedEmail, password };
};
