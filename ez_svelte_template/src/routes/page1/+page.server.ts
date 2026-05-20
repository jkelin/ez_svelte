import { fail } from "@sveltejs/kit";
import {
  contactSchema,
  emptyContactValues,
  type ContactValues,
} from "./schema";
import * as z from "zod";
import type { Actions } from "./$types";

export const actions: Actions = {
  default: async ({ request }) => {
    const formData = await request.formData();
    const result = contactSchema.safeParse(formData);

    if (!result.success) {
      const values = {
        ...emptyContactValues,
        ...Object.fromEntries(formData),
      } as ContactValues;

      return fail(400, {
        errors: z.flattenError(result.error).fieldErrors,
        values,
      });
    }

    // TODO: Persist the validated contact request or forward it to the real backend service.
    return {
      success: true,
      values: emptyContactValues,
    };
  },
};
