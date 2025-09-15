import { Column, Task } from '../types';

// Validation constants
export const VALIDATION_RULES = {
  COLUMN_TITLE: {
    MIN_LENGTH: 1,
    MAX_LENGTH: 50,
  },
  TASK_TITLE: {
    MIN_LENGTH: 1,
    MAX_LENGTH: 100,
  },
  TASK_DESCRIPTION: {
    MAX_LENGTH: 500,
  },
} as const;

// Validation error messages
export const VALIDATION_MESSAGES = {
  COLUMN_TITLE_REQUIRED: 'Column title is required',
  COLUMN_TITLE_TOO_SHORT: `Column title must be at least ${VALIDATION_RULES.COLUMN_TITLE.MIN_LENGTH} character(s)`,
  COLUMN_TITLE_TOO_LONG: `Column title must be ${VALIDATION_RULES.COLUMN_TITLE.MAX_LENGTH} characters or less`,
  TASK_TITLE_REQUIRED: 'Task title is required',
  TASK_TITLE_TOO_SHORT: `Task title must be at least ${VALIDATION_RULES.TASK_TITLE.MIN_LENGTH} character(s)`,
  TASK_TITLE_TOO_LONG: `Task title must be ${VALIDATION_RULES.TASK_TITLE.MAX_LENGTH} characters or less`,
  TASK_DESCRIPTION_TOO_LONG: `Task description must be ${VALIDATION_RULES.TASK_DESCRIPTION.MAX_LENGTH} characters or less`,
  INVALID_ID: 'Invalid ID format',
  INVALID_POSITION: 'Invalid position value',
} as const;

// Validation result type
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

// UUID validation regex
const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// Validate UUID format
export const isValidUUID = (id: string): boolean => {
  return UUID_REGEX.test(id);
};

// Validate column title
export const validateColumnTitle = (title: string): ValidationResult => {
  const errors: string[] = [];

  if (!title || title.trim().length === 0) {
    errors.push(VALIDATION_MESSAGES.COLUMN_TITLE_REQUIRED);
  } else if (title.trim().length < VALIDATION_RULES.COLUMN_TITLE.MIN_LENGTH) {
    errors.push(VALIDATION_MESSAGES.COLUMN_TITLE_TOO_SHORT);
  } else if (title.length > VALIDATION_RULES.COLUMN_TITLE.MAX_LENGTH) {
    errors.push(VALIDATION_MESSAGES.COLUMN_TITLE_TOO_LONG);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Validate task title
export const validateTaskTitle = (title: string): ValidationResult => {
  const errors: string[] = [];

  if (!title || title.trim().length === 0) {
    errors.push(VALIDATION_MESSAGES.TASK_TITLE_REQUIRED);
  } else if (title.trim().length < VALIDATION_RULES.TASK_TITLE.MIN_LENGTH) {
    errors.push(VALIDATION_MESSAGES.TASK_TITLE_TOO_SHORT);
  } else if (title.length > VALIDATION_RULES.TASK_TITLE.MAX_LENGTH) {
    errors.push(VALIDATION_MESSAGES.TASK_TITLE_TOO_LONG);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Validate task description
export const validateTaskDescription = (
  description: string
): ValidationResult => {
  const errors: string[] = [];

  if (
    description &&
    description.length > VALIDATION_RULES.TASK_DESCRIPTION.MAX_LENGTH
  ) {
    errors.push(VALIDATION_MESSAGES.TASK_DESCRIPTION_TOO_LONG);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Validate position value
export const validatePosition = (position: number): ValidationResult => {
  const errors: string[] = [];

  if (
    typeof position !== 'number' ||
    position < 0 ||
    !Number.isInteger(position)
  ) {
    errors.push(VALIDATION_MESSAGES.INVALID_POSITION);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Validate complete column object
export const validateColumn = (column: Partial<Column>): ValidationResult => {
  const errors: string[] = [];

  if (column.id && !isValidUUID(column.id)) {
    errors.push(VALIDATION_MESSAGES.INVALID_ID);
  }

  if (column.title !== undefined) {
    const titleValidation = validateColumnTitle(column.title);
    errors.push(...titleValidation.errors);
  }

  if (column.position !== undefined) {
    const positionValidation = validatePosition(column.position);
    errors.push(...positionValidation.errors);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Validate complete task object
export const validateTask = (task: Partial<Task>): ValidationResult => {
  const errors: string[] = [];

  if (task.id && !isValidUUID(task.id)) {
    errors.push(VALIDATION_MESSAGES.INVALID_ID);
  }

  if (task.columnId && !isValidUUID(task.columnId)) {
    errors.push(VALIDATION_MESSAGES.INVALID_ID);
  }

  if (task.title !== undefined) {
    const titleValidation = validateTaskTitle(task.title);
    errors.push(...titleValidation.errors);
  }

  if (task.description !== undefined) {
    const descriptionValidation = validateTaskDescription(task.description);
    errors.push(...descriptionValidation.errors);
  }

  if (task.position !== undefined) {
    const positionValidation = validatePosition(task.position);
    errors.push(...positionValidation.errors);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// Sanitize string input
export const sanitizeString = (input: string): string => {
  return input.trim().replace(/\s+/g, ' ');
};

// Create validation error message
export const createValidationErrorMessage = (errors: string[]): string => {
  return errors.join('. ');
};
