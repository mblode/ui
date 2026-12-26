---
title: Delete Text People Can Act Without
impact: HIGH
tags: copy, labels, buttons, descriptions
---

## Delete Text People Can Act Without

Generated screens explain themselves too much. Cut every word a person can act without, and make the rest literal.

**Incorrect (restates the label, vague button, joined facts):**

```tsx
<CardHeader>
  <CardTitle>Invoice Settings</CardTitle>
  <CardDescription>Manage your invoice settings here.</CardDescription>
</CardHeader>
<Field>
  <FieldLabel htmlFor="email">Email</FieldLabel>
  <Input id="email" type="email" placeholder="Enter your email" />
  <FieldDescription>Enter the email address for invoices.</FieldDescription>
</Field>
<p>Draft · 3 items · Updated 2m ago</p>
<Button type="submit">Submit</Button>
```

**Correct (one label, one useful consequence, a named action):**

```tsx
<CardHeader>
  <CardTitle>Invoices</CardTitle>
</CardHeader>
<Field>
  <FieldLabel htmlFor="email">Accounts email</FieldLabel>
  <Input id="email" type="email" />
  <FieldDescription>Reminders go here too.</FieldDescription>
</Field>
<Button type="submit">Save invoice settings</Button>
```

Keep these defaults:

- State each fact once per page
- `FieldDescription`, `CardDescription`, and `DialogDescription` are optional. Use one only when it says something the label or title does not
- Name the action and its object on every button: "Create project", not "Submit"
- Use the customer's word for a thing, and the same word everywhere. Keep prop names, enum values, and error codes out of the UI
- Write plain statements. No slogans, cute headings, eyebrow labels, all caps, or "01" numbering
- Do not join facts with `·` or `|`. Use a second line, a column, or a gap
- Put helpful but secondary explanation in a `Tooltip`
