import Container from "@/components/ui/Container";

export default function SiteFooter() {
  return (
    <footer role="contentinfo" aria-label="Site footer" className="mt-12">
      <Container>
        <div className="rounded-2xl border border-slate-200 bg-white shadow-card p-6 md:p-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex items-start gap-3">
              <div className="size-10 rounded-full bg-black text-white grid place-items-center font-bold">
                GM
              </div>
              <div>
                <div className="font-semibold">GetMobi</div>
                <div className="text-sm text-slate-600">
                  Smart device control for financing, retail, and enterprise fleets.
                </div>
              </div>
            </div>
            <div>
              <div className="font-semibold">Company</div>
              <ul className="mt-2 space-y-2 text-sm">
                <li>
                  <a className="underline" href="https://getmobi.me" target="_blank">
                    https://getmobi.me
                  </a>
                </li>
                <li>
                  <a className="underline" href="#contact">
                    Contact sales
                  </a>
                </li>
                <li>
                  <a className="underline" href="#results">
                    Results
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <div className="font-semibold">Get in touch</div>
              <ul className="mt-2 space-y-2 text-sm">
                <li>
                  Email:{" "}
                  <a className="underline" href="mailto:hello@getmobi.me">
                    hello@getmobi.me
                  </a>
                </li>
                <li>
                  Phone:{" "}
                  <a className="underline" href="tel:+79268280833">
                    +7 926 828-08-33
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-6 border-t border-slate-200 pt-4 text-center text-xs text-slate-500">
            © 2025 GetMobi. All rights reserved.
          </div>
        </div>
      </Container>
    </footer>
  );
}
