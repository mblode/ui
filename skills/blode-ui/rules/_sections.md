# Sections

This file defines the Blode UI rule categories, their ordering, impact levels, and filename prefixes.

---

## 1. Composition and Accessibility (comp)

**Impact:** CRITICAL
**Description:** Blode UI components depend on complete composition patterns and required accessibility subcomponents.

## 2. Forms and Validation (form)

**Impact:** HIGH
**Description:** Forms should use the registry's purpose-built field and control patterns instead of ad hoc wrappers.

## 3. Interface Copy (copy)

**Impact:** HIGH
**Description:** Labels, descriptions, and buttons carry only what a person needs in order to act.

## 4. View Behaviour (view)

**Impact:** HIGH
**Description:** Views hold still while they load, survive a reload, and have one primary action.

## 5. Styling and Tokens (style)

**Impact:** HIGH
**Description:** Blode UI relies on semantic tokens, built-in variants, and disciplined Tailwind usage rather than raw color classes.

## 6. Base UI Primitive APIs (api)

**Impact:** HIGH
**Description:** Base UI primitive APIs (`render`, value-shape props, `nativeButton`) must be used correctly. Radix conventions like `asChild` do not apply.

## 7. Icons (icon)

**Impact:** MEDIUM
**Description:** Imports, placement, and sizing rules keep Blode examples visually consistent and avoid subtle component regressions.
