/**
 * Preferences has no look of its own: it renders with `display: contents` and puts each
 * preference on a `data-*` attribute, which your classes style with `in-data-[…]:` variants.
 * Define preferences with `createPreference` from `@ui-sdk/core`, and read one with
 * `usePreference`.
 */
export { Preferences, usePreference } from "@ui-sdk/react/preferences";
