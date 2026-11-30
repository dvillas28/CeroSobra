import { AppNav } from "@/components/app-nav"

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col md:flex-row">
      <AppNav />
      <div className="flex-1 pb-20 md:pb-0">
        <div className="mx-auto w-full max-w-[1120px] px-4 py-8 md:px-8">{children}</div>
      </div>
    </div>
  )
}
