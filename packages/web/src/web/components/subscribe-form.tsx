import { useState } from "react";
import { Loader2, ArrowRight, Check } from "lucide-react";
import { useSubscribe } from "../queries/subscribers";

export function SubscribeForm({ variant = "dark" }: { variant?: "dark" | "cream" }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const subscribe = useSubscribe();

  const onDark = variant === "dark";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Enter a valid email so we can reach you.");
      return;
    }
    subscribe.mutate(
      { email: value },
      {
        onSuccess: () => {
          setDone(true);
          setEmail("");
        },
        onError: () => setError("Something went wrong. Try again in a sec."),
      },
    );
  }

  if (done) {
    return (
      <div
        className={`flex items-center gap-3 rounded-2xl border-2 border-charcoal px-5 py-4 font-semibold ${
          onDark ? "bg-cream text-charcoal" : "bg-charcoal text-cream"
        }`}
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-charcoal">
          <Check className="h-5 w-5" strokeWidth={3} />
        </span>
        You're on the list. We'll holler before we hit the streets.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`h-14 w-full rounded-full border-2 border-charcoal px-6 text-base font-medium outline-none placeholder:text-charcoal/45 focus:ring-4 focus:ring-charcoal/20 ${
            onDark ? "bg-cream text-charcoal" : "bg-white text-charcoal"
          }`}
          aria-label="Email address"
        />
        <button
          type="submit"
          disabled={subscribe.isPending}
          className="group flex h-14 shrink-0 items-center justify-center gap-2 rounded-full border-2 border-charcoal bg-charcoal px-7 text-base font-bold text-gold transition-all hover:bg-brown active:translate-y-0.5 disabled:opacity-70"
        >
          {subscribe.isPending ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              Notify me
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
            </>
          )}
        </button>
      </div>
      {error && (
        <p className={`mt-2 pl-2 text-sm font-medium ${onDark ? "text-charcoal" : "text-ketchup"}`}>
          {error}
        </p>
      )}
    </form>
  );
}
