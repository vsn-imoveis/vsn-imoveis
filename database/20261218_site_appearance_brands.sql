ALTER TABLE public.site_settings
  DROP CONSTRAINT IF EXISTS site_settings_theme_palette_check;

ALTER TABLE public.site_settings
  ADD CONSTRAINT site_settings_theme_palette_check
  CHECK (
    theme_palette IN (
      'navy-gold','green-bronze','graphite-copper','slate-terracotta','burgundy-gold',
      'cyrela','eztec','tegra','even','lavvi','lindenberg','mitre'
    )
    OR theme_palette LIKE 'custom:%'
  );

ALTER TABLE public.site_settings
  DROP CONSTRAINT IF EXISTS site_settings_font_style_check;

ALTER TABLE public.site_settings
  ADD CONSTRAINT site_settings_font_style_check
  CHECK (font_style IN (
    'modern','classic','editorial','minimal',
    'eztec','tegra','even','cyrela','lavvi','lindenberg','mitre'
  ));
