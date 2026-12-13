"use client";

import { Checkbox } from "@/components/ui/checkbox";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { FieldDef } from "@/lib/schemas/rd-project/fields";
import type {
  RdProjectFormData,
  RdProjectFormInput,
} from "@/lib/schemas/rd-project/z";
import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef } from "react";
import type { Control, FieldPath } from "react-hook-form";
import { z } from "zod";

export type RdProjectControl = Control<
  RdProjectFormInput,
  unknown,
  RdProjectFormData
>;

export type RdProjectPath = FieldPath<RdProjectFormInput>;

// A catalogue field holds a string or a list of picks; anything else reads as
// empty rather than leaking "[object Object]" into an input.
const TextValue = z.string().catch("");

const PicksValue = z.array(z.string()).catch([]);

const optional = (field: FieldDef) => (field.required ? "" : " (Optional)");

/**
 * Native radios: one group per field, styled like the form's checkboxes.
 * `FormControl` passes `id` and the `aria-*` links to the error and helper
 * text; they land on the group so assistive tech announces both.
 */
function RadioOptions({
  name,
  label,
  options,
  value,
  onChange,
  ...aria
}: {
  name: string;
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
} & ComponentPropsWithoutRef<"div">) {
  return (
    <div {...aria} role="radiogroup" aria-label={label} className="grid gap-3">
      {options.map((option) => (
        <label
          key={option}
          className="flex items-start gap-3 text-sm leading-snug cursor-pointer"
        >
          <input
            type="radio"
            name={name}
            value={option}
            checked={value === option}
            onChange={() => onChange(option)}
            className="mt-0.5 size-4 shrink-0 cursor-pointer accent-primary"
          />
          <span>{option}</span>
        </label>
      ))}
    </div>
  );
}

/**
 * Renders one catalogue field (`rd-project/fields.ts`) as a form control.
 * Text fields show the sheet's placeholder; choice fields show its helper
 * text under the label.
 */
export function CatalogField({
  control,
  name,
  field: def,
  className,
}: {
  control: RdProjectControl;
  name: RdProjectPath;
  field: FieldDef;
  className?: string;
}) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        const label = (
          <FormLabel>
            {def.label}
            {optional(def)}
          </FormLabel>
        );

        const helper =
          def.kind !== "text" && def.kind !== "textarea" && def.helper ? (
            <FormDescription>{def.helper}</FormDescription>
          ) : null;

        const text = TextValue.parse(field.value);
        const picks = PicksValue.parse(field.value);

        return (
          <FormItem
            className={cn("flex flex-col gap-1 justify-end", className)}
          >
            {label}
            {helper}

            {def.kind === "text" && (
              <FormControl>
                <Input
                  type={def.inputType ?? "text"}
                  placeholder={def.placeholder}
                  name={field.name}
                  ref={field.ref}
                  onBlur={field.onBlur}
                  value={text}
                  onChange={field.onChange}
                />
              </FormControl>
            )}

            {def.kind === "textarea" && (
              <FormControl>
                <Textarea
                  placeholder={def.placeholder}
                  name={field.name}
                  ref={field.ref}
                  onBlur={field.onBlur}
                  value={text}
                  onChange={field.onChange}
                />
              </FormControl>
            )}

            {def.kind === "select" && (
              <Select value={text} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger ref={field.ref} onBlur={field.onBlur}>
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {def.options.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

            {def.kind === "radio" && (
              <FormControl>
                <RadioOptions
                  name={field.name}
                  label={def.label}
                  options={def.options}
                  value={text}
                  onChange={field.onChange}
                />
              </FormControl>
            )}

            {def.kind === "checkboxes" && (
              <div className="grid gap-3 md:grid-cols-2 pt-1">
                {def.options.map((option) => (
                  <label
                    key={option}
                    className="flex items-start gap-3 text-sm leading-snug cursor-pointer"
                  >
                    <Checkbox
                      className="mt-0.5"
                      checked={picks.includes(option)}
                      onCheckedChange={(checked) =>
                        field.onChange(
                          checked
                            ? [...picks, option]
                            : picks.filter((pick) => pick !== option),
                        )
                      }
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            )}

            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}
