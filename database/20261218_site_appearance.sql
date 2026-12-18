ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS theme_palette text NOT NULL DEFAULT 'navy-gold',
  ADD COLUMN IF NOT EXISTS font_style text NOT NULL DEFAULT 'modern';

DO $$
BEGIN
  ALTER TABLE public.site_settings
    ADD CONSTRAINT site_settings_theme_palette_check
    CHECK (theme_palette IN ('navy-gold', 'green-bronze', 'graphite-copper', 'slate-terracotta', 'burgundy-gold'));
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public.site_settings
    ADD CONSTRAINT site_settings_font_style_check
    CHECK (font_style IN ('modern', 'classic', 'editorial', 'minimal'));
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;