<script lang="ts">
  import { enhance } from "$app/forms";
  import { Button } from "$lib/components/ui/button/index.js";
  import * as Field from "$lib/components/ui/field/index.js";
  import { Input } from "$lib/components/ui/input/index.js";
  import { Textarea } from "$lib/components/ui/textarea/index.js";
  import { toast } from "svelte-sonner";
  import * as z from "zod";
  import type { SubmitFunction } from "@sveltejs/kit";
  import {
    contactSchema,
    emptyContactValues,
    type ContactErrors,
    type ContactValues,
  } from "./schema";

  type ContactForm = {
    errors?: ContactErrors;
    values?: ContactValues;
  };

  let { form }: { form?: ContactForm } = $props();

  let clientErrors = $state<ContactErrors>({});
  let clientValues = $state<ContactValues>(emptyContactValues);

  const hasClientErrors = $derived(
    Object.values(clientErrors).some((messages) => messages?.length),
  );
  const values = $derived(
    hasClientErrors ? clientValues : (form?.values ?? clientValues),
  );
  const errors = $derived(
    hasClientErrors ? clientErrors : (form?.errors ?? {}),
  );

  function validateClientForm(formData: FormData): boolean {
    const validation = contactSchema.safeParse(formData);

    if (!validation.success) {
      clientValues = {
        ...emptyContactValues,
        ...Object.fromEntries(formData),
      } as ContactValues;
      clientErrors = z.flattenError(validation.error).fieldErrors;
      return false;
    }

    clientErrors = {};
    return true;
  }

  function handleContactSubmit(event: SubmitEvent) {
    if (
      !validateClientForm(new FormData(event.currentTarget as HTMLFormElement))
    ) {
      event.preventDefault();
    }
  }

  const submitContactForm: SubmitFunction = ({ formData, cancel }) => {
    if (!validateClientForm(formData)) {
      cancel();
      return;
    }

    return async ({ result, update }) => {
      await update({ reset: result.type === "success" });

      if (result.type === "success") {
        clientValues = emptyContactValues;
        toast.success("Thanks, your request was sent.");
      }

      if (result.type === "failure") {
        toast.error("Please fix the highlighted fields.");
      }
    };
  };
</script>

<section
  class="mx-auto grid min-h-[calc(100svh-73px)] w-full max-w-5xl gap-10 border-x border-gray-200 px-5 py-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center dark:border-gray-800"
>
  <div class="space-y-5 text-left">
    <p
      class="text-sm font-medium tracking-[0.2em] text-purple-600 uppercase dark:text-purple-300"
    >
      Contact workflow
    </p>
    <div class="space-y-3">
      <h1 class="text-4xl font-medium text-gray-950 dark:text-gray-50">
        Page 1
      </h1>
      <p class="max-w-xl text-gray-600 dark:text-gray-400">
        This route demonstrates a shadcn-svelte form that validates with Zod on
        a SvelteKit backend action.
      </p>
    </div>
    <Button variant="outline" href="/">Back home</Button>
  </div>

  <form
    method="POST"
    onsubmit={handleContactSubmit}
    use:enhance={submitContactForm}
    class="rounded-3xl border border-gray-200 bg-white/80 p-6 text-left shadow-sm dark:border-gray-800 dark:bg-gray-950/70"
  >
    <Field.Set>
      <Field.Legend>Project request</Field.Legend>
      <Field.Description>
        Send a short message and the server action will validate it before
        accepting the request.
      </Field.Description>
      <Field.Group class="mt-6">
        <Field.Field data-invalid={Boolean(errors.name?.length)}>
          <Field.Label for="contact-name">Name</Field.Label>
          <Input
            id="contact-name"
            name="name"
            autocomplete="name"
            placeholder="Ada Lovelace"
            value={values.name}
            aria-invalid={Boolean(errors.name?.length)}
          />
          {#if errors.name?.[0]}
            <Field.Error>{errors.name[0]}</Field.Error>
          {/if}
        </Field.Field>

        <Field.Field data-invalid={Boolean(errors.email?.length)}>
          <Field.Label for="contact-email">Email</Field.Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autocomplete="email"
            placeholder="ada@example.com"
            value={values.email}
            aria-invalid={Boolean(errors.email?.length)}
          />
          {#if errors.email?.[0]}
            <Field.Error>{errors.email[0]}</Field.Error>
          {/if}
        </Field.Field>

        <Field.Field data-invalid={Boolean(errors.message?.length)}>
          <Field.Label for="contact-message">Message</Field.Label>
          <Textarea
            id="contact-message"
            name="message"
            placeholder="Tell us what you want to build..."
            class="min-h-32 resize-none"
            value={values.message}
            aria-invalid={Boolean(errors.message?.length)}
          />
          <Field.Description>
            Include the goal, audience, and any important constraints.
          </Field.Description>
          {#if errors.message?.[0]}
            <Field.Error>{errors.message[0]}</Field.Error>
          {/if}
        </Field.Field>

        <Field.Field orientation="horizontal" class="justify-end">
          <Button type="submit">Send request</Button>
        </Field.Field>
      </Field.Group>
    </Field.Set>
  </form>
</section>
