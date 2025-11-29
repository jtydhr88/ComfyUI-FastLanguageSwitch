import { app } from "../../scripts/app.js";

const { ComfyButton } = window.comfyAPI.button;

const LANGUAGE_OPTIONS = [
  { value: "en", text: "English" },
  { value: "zh", text: "中文" },
  { value: "zh-TW", text: "繁體中文" },
  { value: "ru", text: "Русский" },
  { value: "ja", text: "日本語" },
  { value: "ko", text: "한국어" },
  { value: "fr", text: "Français" },
  { value: "es", text: "Español" },
  { value: "ar", text: "عربي" },
  { value: "tr", text: "Türkçe" },
  { value: "pt-BR", text: "Português (BR)" },
];

function getLanguageText(value) {
  return LANGUAGE_OPTIONS.find((opt) => opt.value === value)?.text ?? value;
}

function getTargetLanguage() {
  const currentLocale = app.ui.settings.getSettingValue("Comfy.Locale");
  const primary = app.ui.settings.getSettingValue(
    "Comfy.LanguageToggle.PrimaryLanguage"
  );
  const secondary = app.ui.settings.getSettingValue(
    "Comfy.LanguageToggle.SecondaryLanguage"
  );
  return currentLocale === primary ? secondary : primary;
}

app.registerExtension({
  name: "Comfy.LanguageToggle",

  settings: [
    {
      id: "Comfy.LanguageToggle.PrimaryLanguage",
      category: ["Quick Language Switch", "Primary Language"],
      name: "Primary Language",
      tooltip:
        "The first language for quick toggle. Click the toggle button to switch between primary and secondary languages.",
      type: "combo",
      options: LANGUAGE_OPTIONS,
      defaultValue: "en",
    },
    {
      id: "Comfy.LanguageToggle.SecondaryLanguage",
      category: ["Quick Language Switch", "Secondary Language"],
      name: "Secondary Language",
      tooltip:
        "The second language for quick toggle. Click the toggle button to switch between primary and secondary languages.",
      type: "combo",
      options: LANGUAGE_OPTIONS,
      defaultValue: "zh",
    },
  ],

  setup(app) {
    const button = new ComfyButton({
      icon: "web",
      tooltip: "Toggle Language",
      content: getLanguageText(getTargetLanguage()),
      action: () => {
        const newLocale = getTargetLanguage();

        app.ui.settings.setSettingValue("Comfy.Locale", newLocale);

        button.content = getLanguageText(getTargetLanguage());
      },
    });

    app.menu?.settingsGroup.append(button);
  },
});
