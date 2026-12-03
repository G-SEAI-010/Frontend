export function ThemeToggle() {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input className="theme-controller toggle toggle-sm" type="checkbox" value="dark" />
      Dunkelmodus
    </label>
  )
}
