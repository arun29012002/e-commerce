import { useState } from "react";
import { Palette, Type, Layout, Sun, Moon, Monitor, Smartphone, Tablet } from "lucide-react";
import { useThemeStore } from "../../stores/useStore";
import { cn } from "../../lib/utils";

type Tab = "colors" | "typography" | "layout" | "preview";

const presetColors = [
  { name: "Blue", primary: "#2563eb", secondary: "#1e40af" },
  { name: "Emerald", primary: "#059669", secondary: "#047857" },
  { name: "Violet", primary: "#7c3aed", secondary: "#6d28d9" },
  { name: "Rose", primary: "#e11d48", secondary: "#be123c" },
  { name: "Amber", primary: "#d97706", secondary: "#b45309" },
  { name: "Cyan", primary: "#0891b2", secondary: "#0e7490" },
];

const fontOptions = [
  { name: "Inter", value: "Inter, sans-serif" },
  { name: "Roboto", value: "Roboto, sans-serif" },
  { name: "Open Sans", value: "Open Sans, sans-serif" },
  { name: "Poppins", value: "Poppins, sans-serif" },
];

export default function ThemeBuilder() {
  const [activeTab, setActiveTab] = useState<Tab>("colors");
  const { isDarkMode, primaryColor, toggleDarkMode, setPrimaryColor } = useThemeStore();
  const [selectedFont, setSelectedFont] = useState("Inter, sans-serif");
  const [borderRadius, setBorderRadius] = useState(8);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");

  const tabs: { id: Tab; label: string; icon: any }[] = [
    { id: "colors", label: "Colors", icon: Palette },
    { id: "typography", label: "Typography", icon: Type },
    { id: "layout", label: "Layout", icon: Layout },
    { id: "preview", label: "Preview", icon: Monitor },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Theme Builder</h1>
        <button
          onClick={toggleDarkMode}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          {isDarkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  activeTab === tab.id
                    ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600"
                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
                )}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            {activeTab === "colors" && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Color Theme</h2>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Presets</h3>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                    {presetColors.map((preset) => (
                      <button
                        key={preset.name}
                        onClick={() => setPrimaryColor(preset.primary)}
                        className={cn(
                          "flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-colors",
                          primaryColor === preset.primary
                            ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20"
                            : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                        )}
                      >
                        <div
                          className="w-8 h-8 rounded-full"
                          style={{ backgroundColor: preset.primary }}
                        />
                        <span className="text-xs text-gray-600 dark:text-gray-400">{preset.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Custom Color</h3>
                  <div className="flex items-center gap-4">
                    <input
                      type="color"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="w-16 h-16 rounded-lg cursor-pointer"
                    />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Primary Color</p>
                      <p className="font-mono text-lg text-gray-900 dark:text-white">{primaryColor}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Preview</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <button
                        className="px-6 py-2.5 text-white rounded-lg font-medium"
                        style={{ backgroundColor: primaryColor }}
                      >
                        Primary Button
                      </button>
                      <button
                        className="px-6 py-2.5 border-2 rounded-lg font-medium"
                        style={{ borderColor: primaryColor, color: primaryColor }}
                      >
                        Outline Button
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: primaryColor }}
                      />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Active indicator</span>
                    </div>
                    <a href="#" className="text-sm font-medium" style={{ color: primaryColor }}>
                      Link color
                    </a>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "typography" && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Typography</h2>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Font Family</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {fontOptions.map((font) => (
                      <button
                        key={font.name}
                        onClick={() => setSelectedFont(font.value)}
                        className={cn(
                          "p-4 rounded-lg border-2 text-left transition-colors",
                          selectedFont === font.value
                            ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20"
                            : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                        )}
                      >
                        <p className="font-medium text-gray-900 dark:text-white" style={{ fontFamily: font.value }}>
                          {font.name}
                        </p>
                        <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: font.value }}>
                          The quick brown fox
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Preview</h3>
                  <div className="space-y-4" style={{ fontFamily: selectedFont }}>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Heading 1</h1>
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Heading 2</h2>
                    <h3 className="text-xl font-medium text-gray-900 dark:text-white">Heading 3</h3>
                    <p className="text-base text-gray-600 dark:text-gray-300">
                      Body text: The quick brown fox jumps over the lazy dog. This is how your content will look with the selected font.
                    </p>
                    <p className="text-sm text-gray-500">Small text for captions and secondary information.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "layout" && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Layout Settings</h2>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Border Radius</h3>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="0"
                      max="24"
                      value={borderRadius}
                      onChange={(e) => setBorderRadius(parseInt(e.target.value))}
                      className="flex-1"
                    />
                    <span className="w-12 text-right text-sm font-medium">{borderRadius}px</span>
                  </div>
                  <div className="flex gap-4 mt-4">
                    <div
                      className="w-24 h-24 bg-blue-600"
                      style={{ borderRadius: `${borderRadius}px` }}
                    />
                    <div
                      className="w-24 h-12 bg-gray-200 dark:bg-gray-700"
                      style={{ borderRadius: `${borderRadius}px` }}
                    />
                    <div
                      className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full"
                      style={{ borderRadius: `${borderRadius >= 12 ? 999 : borderRadius}px` }}
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === "preview" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Live Preview</h2>
                  <div className="flex items-center gap-2 border border-gray-200 dark:border-gray-700 rounded-lg p-1">
                    <button
                      onClick={() => setPreviewDevice("desktop")}
                      className={cn(
                        "p-2 rounded transition-colors",
                        previewDevice === "desktop" ? "bg-gray-100 dark:bg-gray-700" : ""
                      )}
                    >
                      <Monitor className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setPreviewDevice("tablet")}
                      className={cn(
                        "p-2 rounded transition-colors",
                        previewDevice === "tablet" ? "bg-gray-100 dark:bg-gray-700" : ""
                      )}
                    >
                      <Tablet className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setPreviewDevice("mobile")}
                      className={cn(
                        "p-2 rounded transition-colors",
                        previewDevice === "mobile" ? "bg-gray-100 dark:bg-gray-700" : ""
                      )}
                    >
                      <Smartphone className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-900">
                  <div
                    className="mx-auto bg-white dark:bg-gray-800 transition-all"
                    style={{
                      width: previewDevice === "mobile" ? "375px" : previewDevice === "tablet" ? "768px" : "100%",
                      maxWidth: "100%",
                    }}
                  >
                    {/* Mock Storefront */}
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-8 h-8 rounded-lg"
                            style={{ backgroundColor: primaryColor }}
                          />
                          <span className="font-bold text-gray-900 dark:text-white">Store</span>
                        </div>
                        <div className="flex gap-4 text-sm" style={{ color: primaryColor }}>
                          <span>Shop</span>
                          <span>About</span>
                          <span>Contact</span>
                        </div>
                      </div>

                      <div
                        className="h-32 rounded-lg mb-6 flex items-center justify-center text-white font-bold text-xl"
                        style={{ backgroundColor: primaryColor }}
                      >
                        Hero Banner
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div
                          className="aspect-square rounded-lg bg-gray-200 dark:bg-gray-700"
                          style={{ borderRadius: `${borderRadius}px` }}
                        />
                        <div
                          className="aspect-square rounded-lg bg-gray-200 dark:bg-gray-700"
                          style={{ borderRadius: `${borderRadius}px` }}
                        />
                      </div>

                      <div className="mt-6 flex gap-3">
                        <button
                          className="px-6 py-2.5 text-white rounded-lg font-medium"
                          style={{ backgroundColor: primaryColor, borderRadius: `${borderRadius}px` }}
                        >
                          Shop Now
                        </button>
                        <button
                          className="px-6 py-2.5 border-2 rounded-lg font-medium"
                          style={{
                            borderColor: primaryColor,
                            color: primaryColor,
                            borderRadius: `${borderRadius}px`,
                          }}
                        >
                          Learn More
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
