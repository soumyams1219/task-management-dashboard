import type { TaskFormErrors, TaskFormValues, TaskPriority } from "@/types/task";

const TITLE_MIN_LENGTH = 3;
const TITLE_MAX_LENGTH = 80;
const DESCRIPTION_MIN_LENGTH = 5;
const DESCRIPTION_MAX_LENGTH = 300;
const VALID_PRIORITIES: readonly TaskPriority[] = ["low", "medium", "high"];

/**
 * Validates controlled task form inputs manually without external libraries.
 */
export function validateTaskForm(values: TaskFormValues): TaskFormErrors {
  const errors: TaskFormErrors = {};
  const trimmedTitle = values.title.trim();
  const trimmedDescription = values.description.trim();

  if (!trimmedTitle) {
    errors.title = "Task title is required.";
  } else if (trimmedTitle.length < TITLE_MIN_LENGTH) {
    errors.title = `Title must be at least ${TITLE_MIN_LENGTH} characters.`;
  } else if (trimmedTitle.length > TITLE_MAX_LENGTH) {
    errors.title = `Title must be ${TITLE_MAX_LENGTH} characters or fewer.`;
  }

  if (!trimmedDescription) {
    errors.description = "Task description is required.";
  } else if (trimmedDescription.length < DESCRIPTION_MIN_LENGTH) {
    errors.description = `Description must be at least ${DESCRIPTION_MIN_LENGTH} characters.`;
  } else if (trimmedDescription.length > DESCRIPTION_MAX_LENGTH) {
    errors.description = `Description must be ${DESCRIPTION_MAX_LENGTH} characters or fewer.`;
  }

  if (!VALID_PRIORITIES.includes(values.priority)) {
    errors.priority = "Please select a valid priority level.";
  }

  return errors;
}

/**
 * Returns true when at least one validation error message is present.
 */
export function hasValidationErrors(errors: TaskFormErrors): boolean {
  return Object.values(errors).some((message) => Boolean(message));
}
