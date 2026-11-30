"use client";

import { useEffect, useId, useMemo, useRef, useState, type ChangeEvent, type CSSProperties, type KeyboardEvent } from "react";
import { COUNTRIES, DEFAULT_COUNTRY, findCountry, searchCountries } from "@/lib/countries";
import { validateAll, validateField, type Errors, type SchemaName } from "@/lib/validation";

type Values = Record<string, string>;

/**
 * Form state with shared validation. Errors appear while typing once the value is wrong,
 * stay hidden for an empty untouched field until blur or submit, and clear once valid.
 */
export function useValidatedForm(schema: SchemaName, idPrefix: string, initial: Values) {
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const blurred = useRef(new Set<string>());

  function show(field: string, next: Values) {
    const err = validateField(schema, field, next);
    const hide = !next[field]?.trim() && !blurred.current.has(field);
    setErrors((prev) => {
      const out = { ...prev };
      if (err && !hide) out[field] = err;
      else delete out[field];
      return out;
    });
  }

  function set(field: string, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    show(field, next);
    // A new country changes the valid phone length.
    if (field === "country" && next.phone) show("phone", next);
  }

  function blur(field: string) {
    blurred.current.add(field);
    show(field, values);
  }

  /** Returns true when valid; otherwise shows every error and focuses the first invalid field. */
  function check(): boolean {
    const all = validateAll(schema, values);
    setErrors(all);
    const first = Object.keys(all)[0];
    if (first) {
      Object.keys(all).forEach((f) => blurred.current.add(f));
      requestAnimationFrame(() => document.getElementById(`${idPrefix}-${first}`)?.focus());
      return false;
    }
    return true;
  }

  function reset() {
    setValues(initial);
    setErrors({});
    blurred.current.clear();
  }

  /** Props for a text input, textarea or select. */
  function field(name: string) {
    const id = `${idPrefix}-${name}`;
    return {
      id,
      name,
      value: values[name] ?? "",
      onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(name, e.target.value),
      onBlur: () => blur(name),
      "aria-invalid": errors[name] ? (true as const) : undefined,
      "aria-describedby": errors[name] ? `${id}-error` : undefined,
    };
  }

  return { values, errors, set, blur, check, reset, field, setErrors };
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="mt-1 text-sm" style={{ color: "var(--form-error, var(--danger, #c62828))" }}>
      {error}
    </p>
  );
}

type PhoneProps = {
  form: ReturnType<typeof useValidatedForm>;
  idPrefix: string;
  inputClass: string;
  /** Classes for the dropdown panel (background, border, text colour). */
  panelClass?: string;
  panelStyle?: CSSProperties;
  label?: string;
};

/** Searchable country code selector plus a digits-only phone input. */
export function PhoneField({ form, idPrefix, inputClass, panelClass = "", panelStyle, label = "Phone Number" }: PhoneProps) {
  const uid = useId();
  const phoneId = `${idPrefix}-phone`;
  const countryId = `${idPrefix}-country`;
  const listId = `${uid}-list`;
  const country = findCountry(form.values.country) ?? findCountry(DEFAULT_COUNTRY) ?? COUNTRIES[0];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const results = useMemo(() => searchCountries(query), [query]);
  const err = form.errors.phone || form.errors.country;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [open]);

  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  function openList() {
    setQuery("");
    setActive(Math.max(0, COUNTRIES.findIndex((c) => c.iso2 === country.iso2)));
    setOpen(true);
    requestAnimationFrame(() => search.current?.focus());
  }

  function choose(iso2: string) {
    form.set("country", iso2);
    setOpen(false);
    requestAnimationFrame(() => document.getElementById(phoneId)?.focus());
  }

  function onKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[active]) choose(results[active].iso2);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      button.current?.focus();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  }

  const phone = form.field("phone");
  return (
    <div>
      <label htmlFor={phoneId} className="mb-1 block text-sm font-medium">
        {label} *
      </label>
      <div ref={wrap} className="relative flex min-w-0 gap-2">
        <input type="hidden" name="country" value={country.iso2} />
        <button
          ref={button}
          id={countryId}
          type="button"
          className={`${inputClass} w-auto! shrink-0 inline-flex items-center gap-1.5 whitespace-nowrap`}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`Country code: ${country.name} ${country.dial}`}
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              openList();
            }
          }}
        >
          <span aria-hidden>{country.flag}</span>
          <span className="hidden max-w-36 truncate sm:inline">{country.name}</span>
          <span>{country.dial}</span>
          <span aria-hidden className="text-xs opacity-60">▾</span>
        </button>
        <input
          {...phone}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          maxLength={country.maxLen + 1}
          placeholder={"9".repeat(Math.min(country.maxLen, 10))}
          className={`${inputClass} min-w-0 flex-1`}
          onChange={(e) => form.set("phone", e.target.value.replace(/\D/g, ""))}
          aria-describedby={err ? `${phoneId}-error` : undefined}
          aria-invalid={err ? true : undefined}
        />
        {open && (
          <div className={`absolute left-0 right-0 top-full z-50 mt-1 rounded-lg border p-2 shadow-lg ${panelClass}`} style={panelStyle}>
            <input
              ref={search}
              type="text"
              role="combobox"
              aria-expanded
              aria-controls={listId}
              aria-activedescendant={results[active] ? `${uid}-opt-${results[active].iso2}` : undefined}
              aria-label="Search country or code"
              placeholder="Search Country or Code"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKey}
              className={`${inputClass} py-2!`}
            />
            <ul ref={list} id={listId} role="listbox" aria-label="Countries" className="mt-2 max-h-60 overflow-y-auto">
              {results.length === 0 && <li className="px-3 py-2 text-sm opacity-70">No matching country.</li>}
              {results.map((c, i) => (
                <li
                  key={c.iso2}
                  id={`${uid}-opt-${c.iso2}`}
                  data-i={i}
                  role="option"
                  aria-selected={c.iso2 === country.iso2}
                  onMouseEnter={() => setActive(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(c.iso2)}
                  className={`flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm ${i === active ? "bg-black/10" : ""}`}
                >
                  <span aria-hidden>{c.flag}</span>
                  <span className="min-w-0 flex-1 truncate">{c.name}</span>
                  <span className="shrink-0 opacity-70">{c.dial}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <FieldError id={phoneId} error={err} />
    </div>
  );
}
