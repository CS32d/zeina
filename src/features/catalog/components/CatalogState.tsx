import { Link } from "react-router";

import { Button } from "@/components/ui";
import { useAuthStore } from "@/stores/auth.store";

interface CatalogStateProps {
  loading: boolean;
  error: boolean;
  onRetry?: () => void;
}

/** Full-width loading / sign-in / error block for catalog pages. */
export function CatalogState({ loading, error, onRetry }: CatalogStateProps) {
  const signedIn = useAuthStore((state) => Boolean(state.accessToken));

  if (!signedIn) {
    return (
      <section className="space-y-6 py-24 text-center" role="status">
        <h1 className="text-heading-2 text-heading">
          سجّل الدخول لعرض المحتوى
        </h1>
        <Link to="/login" className="text-primary underline">
          تسجيل الدخول
        </Link>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="py-24 text-center text-body text-ink-secondary" role="status">
        جاري التحميل...
      </section>
    );
  }

  if (error) {
    return (
      <section className="space-y-6 py-24 text-center" role="alert">
        <h1 className="text-heading-3 text-heading">تعذّر تحميل البيانات</h1>
        {onRetry && (
          <Button variant="secondary" onClick={onRetry}>
            إعادة المحاولة
          </Button>
        )}
      </section>
    );
  }

  return null;
}
