import * as z from "zod";

const contactFieldsSchema = z.object({
  name: z.string().trim().min(2, "Enter at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more about your project."),
});

export const contactSchema = z.preprocess(
  (input) => (input instanceof FormData ? Object.fromEntries(input) : input),
  contactFieldsSchema,
);

export type ContactValues = z.infer<typeof contactFieldsSchema>;
export type ContactErrors = z.inferFlattenedErrors<
  typeof contactFieldsSchema
>["fieldErrors"];

export const emptyContactValues: ContactValues = {
  name: "",
  email: "",
  message: "",
};
