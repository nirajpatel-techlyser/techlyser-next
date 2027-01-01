import { getAdminSiteSettings } from "@/lib/settings";
import DatabaseNotice from "@/components/admin/DatabaseNotice";
import ColorPaletteForm from "@/components/admin/forms/ColorPaletteForm";
import ThemeSettingsForm from "@/components/admin/forms/ThemeSettingsForm";
import SocialLinksForm from "@/components/admin/forms/SocialLinksForm";
import { getActivePaletteId } from "@/lib/active-color-palette";
import { isDbSiteSettingsEnabled } from "@/lib/runtime-flags";

export default async function AdminSettingsPage() {
  const result = await getAdminSiteSettings();
  const paletteId = getActivePaletteId();
  const siteSettingsDb = isDbSiteSettingsEnabled();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Site Settings
        </h1>
        <p className="mt-2 text-slate-600">
          Control public website colors, logos, theme, and social profile links
          from the backend.
        </p>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Color palettes</h2>
        <p className="mt-1 text-sm text-slate-500">
          Each palette has its own logo set and colors. Selecting one updates
          the public website immediately. More palettes can be added later.
        </p>
        <div className="mt-6">
          <ColorPaletteForm initialPaletteId={paletteId} />
        </div>
      </section>

      {!result.ok ? (
        <DatabaseNotice issue={result.issue} />
      ) : null}

      {result.ok ? (
      <>
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Website Theme</h2>
        <p className="mt-1 text-sm text-slate-500">
          Dark = black background + white headings. Light = white background +
          black headings. Highlighter stays orange in both.
          {siteSettingsDb
            ? " Public site reads these from DB."
            : " Public site uses code defaults until ENABLE_DB_SITE_SETTINGS=true (saves CU)."}
        </p>
        <div className="mt-6">
          <ThemeSettingsForm initialTheme={result.data.theme} />
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Social Links</h2>
        <p className="mt-1 text-sm text-slate-500">
          These icons appear in the bottom CTA section. Leave blank to hide an
          icon. Hover color is orange.
        </p>
        <div className="mt-6">
          <SocialLinksForm
            initialValues={{
              whatsappUrl: result.data.whatsappUrl,
              facebookUrl: result.data.facebookUrl,
              googleUrl: result.data.googleUrl,
              instagramUrl: result.data.instagramUrl,
              linkedinUrl: result.data.linkedinUrl,
            }}
          />
        </div>
      </section>
      </>
      ) : null}
    </div>
  );
}
