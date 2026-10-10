const Header = () => {
  return (
    <>
      <header className="bg-[#1a1a1a]">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-2" aria-label="Devon King's">
            <span className="rounded bg-[#C8102E] px-2.5 py-1 text-[10px] font-black tracking-[0.2em] text-white">
              DEVON
            </span>
            <span className="font-serif text-2xl font-black text-white">KING&apos;S</span>
          </div>
          <span className="max-w-28 text-right font-sans text-[10px] font-semibold tracking-wide text-[#F5A623]">
            PREMIUM COOKING OIL
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-4xl bg-[#fafaf0] px-4 py-6 text-[#1a1a1a]">
        <h1 className="font-serif text-xl font-black leading-snug text-[#C8102E]">
          Devon Kings Cooking Oil Distributor/Purchase Permit Registrations Portal
        </h1>
        <p className="mt-2 text-sm leading-relaxed">
          Devon Kings cooking oil is a fresh, affordable vegetable oil for your family. Tamper-proof packaging helps keep it safe and pure.
        </p>
        <p className="mt-2 text-sm leading-relaxed">
          Apply here to become a distributor or receive a purchase permit for our products. An approved permit gives you access to purchase and assessment.
        </p>

        <aside className="mt-4 rounded-md border border-[#e6c200] bg-[#fff3cd] p-3 text-xs leading-relaxed text-[#444]">
          <p>
            <strong>Application notice:</strong> Processing typically takes 24-48 hours. Applying is free. If approved, you will receive a deposit receipt for activation; receipts are valid for 24 hours and are verified against your bank account details. Contact us within 24-48 hours of receiving a receipt if there is an issue.
          </p>
          <p className="mt-2">
            A confirmation email with your registration details will be sent after submission. Existing-account registrations are also checked; when a receipt is detected, details are sent to your email and renewal is completed within 3 business days.
          </p>
          </aside>
        
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a className="font-semibold text-[#C8102E] underline" href="mailto:farmingexporters@gmail.com">
            farmingexporters@gmail.com
          </a>
          <a className="font-semibold text-[#C8102E] underline" href="#application">
            Click here to apply
          </a>
        </div>
      </section>
    </>
  );
}

export default Header;
