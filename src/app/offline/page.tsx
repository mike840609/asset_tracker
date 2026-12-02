// S3: force-static is incompatible with nextConfig.cacheComponents (PPR mode).
// PPR prerendering the Suspense fallback shell is the correct tier here.
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { WifiOff } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Offline — astt",
  robots: { index: false },
};

function OfflineCard({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-svh w-full items-center justify-center overflow-y-auto p-6">
      <div className="w-full max-w-md rounded-xl border bg-card p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
          <WifiOff className="h-6 w-6" aria-hidden="true" />
        </div>
        {children}
      </div>
    </main>
  );
}

async function OfflineContent() {
  const t = await getTranslations();

  return (
    <>
      <h1 className="text-lg font-semibold">{t("offline.title")}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{t("offline.description")}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {/* An empty URL retries the current document, including its query, without hydration. */}
        <a href="" className={cn(buttonVariants(), "h-11 md:h-8")}>
          {t("offline.retry")}
        </a>
        <Link href="/" className={cn(buttonVariants({ variant: "outline" }), "h-11 md:h-8")}>
          {t("errors.backHome")}
        </Link>
      </div>
    </>
  );
}

export default function OfflinePage() {
  return (
    <Suspense
      fallback={
        <OfflineCard>
          <div className="animate-pulse space-y-3">
            <div className="mx-auto h-5 w-40 rounded bg-muted" />
            <div className="h-4 w-full rounded bg-muted" />
            <div className="mx-auto mt-6 h-11 w-24 rounded-md bg-muted md:h-8" />
          </div>
        </OfflineCard>
      }
    >
      <OfflineCard>
        <OfflineContent />
      </OfflineCard>
    </Suspense>
  );
}
