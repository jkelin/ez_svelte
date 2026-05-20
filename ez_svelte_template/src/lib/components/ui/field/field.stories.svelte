<script module>
  import { defineMeta } from "@storybook/addon-svelte-csf";

  import { Button } from "$lib/components/ui/button/index.js";
  import { Input } from "$lib/components/ui/input/index.js";
  import { Textarea } from "$lib/components/ui/textarea/index.js";
  import * as Field from "./index.js";

  const { Story } = defineMeta({
    title: "UI/Field",
  });
</script>

<Story name="Form Group" asChild>
  <form class="w-full max-w-md rounded-lg border p-6">
    <Field.Set>
      <Field.Legend>Profile</Field.Legend>
      <Field.Description>
        Group related inputs with labels, descriptions, and actions.
      </Field.Description>
      <Field.Group class="mt-6">
        <Field.Field>
          <Field.Label for="field-story-name">Name</Field.Label>
          <Input id="field-story-name" placeholder="Ada Lovelace" />
          <Field.Description
            >This appears on your public profile.</Field.Description
          >
        </Field.Field>

        <Field.Field>
          <Field.Label for="field-story-message">Message</Field.Label>
          <Textarea
            id="field-story-message"
            placeholder="Share a short project summary."
            class="resize-none"
          />
        </Field.Field>

        <Field.Separator />

        <Field.Field orientation="horizontal" class="justify-end">
          <Button type="button">Save profile</Button>
        </Field.Field>
      </Field.Group>
    </Field.Set>
  </form>
</Story>

<Story name="Validation Error" asChild>
  <div class="w-full max-w-md">
    <Field.Field data-invalid>
      <Field.Label for="field-story-email">Email</Field.Label>
      <Input
        id="field-story-email"
        type="email"
        value="not-an-email"
        aria-invalid
      />
      <Field.Error>Enter a valid email address.</Field.Error>
    </Field.Field>
  </div>
</Story>

<Story name="Responsive Orientation" asChild>
  <div class="w-full max-w-2xl">
    <Field.Group class="@container/field-group">
      <Field.Field orientation="responsive">
        <Field.Content>
          <Field.Label for="field-story-company">Company</Field.Label>
          <Field.Description>
            The organization associated with this request.
          </Field.Description>
        </Field.Content>
        <Input id="field-story-company" placeholder="Analytical Engines Inc." />
      </Field.Field>
    </Field.Group>
  </div>
</Story>
