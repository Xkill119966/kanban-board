import {
    validateColumnTitle,
    validateTaskTitle,
    validateTaskDescription,
    validateColumn,
    validateTask,
    isValidUUID,
    sanitizeString,
    createValidationErrorMessage,
    VALIDATION_MESSAGES,
} from '../validation';

describe('Validation Utils', () => {
    describe('isValidUUID', () => {
        it('should validate correct UUID v4 format', () => {
            const validUUID = '550e8400-e29b-41d4-a716-446655440000';
            expect(isValidUUID(validUUID)).toBe(true);
        });

        it('should reject invalid UUID formats', () => {
            expect(isValidUUID('invalid-uuid')).toBe(false);
            expect(isValidUUID('550e8400-e29b-41d4-a716')).toBe(false);
            expect(isValidUUID('')).toBe(false);
        });
    });

    describe('validateColumnTitle', () => {
        it('should validate correct column titles', () => {
            const result = validateColumnTitle('To Do');
            expect(result.isValid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });

        it('should reject empty titles', () => {
            const result = validateColumnTitle('');
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain(VALIDATION_MESSAGES.COLUMN_TITLE_REQUIRED);
        });

        it('should reject titles that are too long', () => {
            const longTitle = 'a'.repeat(51);
            const result = validateColumnTitle(longTitle);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain(VALIDATION_MESSAGES.COLUMN_TITLE_TOO_LONG);
        });
    });

    describe('validateTaskTitle', () => {
        it('should validate correct task titles', () => {
            const result = validateTaskTitle('Sample Task');
            expect(result.isValid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });

        it('should reject empty titles', () => {
            const result = validateTaskTitle('');
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain(VALIDATION_MESSAGES.TASK_TITLE_REQUIRED);
        });

        it('should reject titles that are too long', () => {
            const longTitle = 'a'.repeat(101);
            const result = validateTaskTitle(longTitle);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain(VALIDATION_MESSAGES.TASK_TITLE_TOO_LONG);
        });
    });

    describe('validateTaskDescription', () => {
        it('should validate correct descriptions', () => {
            const result = validateTaskDescription('This is a valid description');
            expect(result.isValid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });

        it('should allow empty descriptions', () => {
            const result = validateTaskDescription('');
            expect(result.isValid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });

        it('should reject descriptions that are too long', () => {
            const longDescription = 'a'.repeat(501);
            const result = validateTaskDescription(longDescription);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain(VALIDATION_MESSAGES.TASK_DESCRIPTION_TOO_LONG);
        });
    });

    describe('sanitizeString', () => {
        it('should trim whitespace and normalize spaces', () => {
            expect(sanitizeString('  hello   world  ')).toBe('hello world');
            expect(sanitizeString('test\n\nstring')).toBe('test string');
        });
    });

    describe('createValidationErrorMessage', () => {
        it('should join multiple errors with periods', () => {
            const errors = ['Error 1', 'Error 2', 'Error 3'];
            expect(createValidationErrorMessage(errors)).toBe('Error 1. Error 2. Error 3');
        });
    });
});