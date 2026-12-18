ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS theme_customization jsonb NOT NULL DEFAULT '{}'::jsonb;

ALTER TABLE public.site_settings
  DROP CONSTRAINT IF EXISTS site_settings_theme_palette_check;

ALTER TABLE public.site_settings
  ADD CONSTRAINT site_settings_theme_palette_check
  CHECK (theme_palette IN (
    'navy-gold','green-bronze','graphite-copper','slate-terracotta','burgundy-gold',
    'cyrela','eztec','tegra','even','lavvi','lindenberg','mitre','custom'
  ));

COMMENT ON COLUMN public.site_settings.theme_customization IS
  'Tokens de cor, tipografia e forma configurados para o site público desta instalação/cliente.';
