const p = "leading-7 [&:not(:first-child)]:mt-6";
const h3 = "mt-8 scroll-m-20 text-balance font-semibold text-2xl tracking-tight";
const cell = "border px-4 py-2 text-left";

export const TypographyDemo = () => (
  <div>
    <h2 className="scroll-m-20 text-balance font-extrabold text-4xl tracking-tight">
      How we price a project
    </h2>
    <p className="text-muted-foreground text-xl leading-8 [&:not(:first-child)]:mt-6">
      A quote is a promise about the future. Ours used to be wrong by about a third, so we changed
      what we promise.
    </p>
    <h2 className="mt-10 scroll-m-20 border-b pb-2 font-semibold text-3xl tracking-tight">
      Start with the smallest version
    </h2>
    <p className={p}>
      We price the first release, not the whole idea. Once it’s live we{" "}
      <a className="font-medium text-primary underline underline-offset-4" href="#what-changed">
        look at how people use it
      </a>{" "}
      and price the next one.
    </p>
    <blockquote className="mt-6 border-l-2 pl-6">
      “The second quote is always better than the first, because by then we’ve met the work.”
    </blockquote>
    <h3 className={h3}>What goes into a quote</h3>
    <ul className="my-6 ml-6 list-disc [&>li]:mt-2">
      <li>The hours we expect, as a range</li>
      <li>What would push us to the top of that range</li>
      <li>What we’ve left out, and why</li>
    </ul>
    <h3 className={h3} id="what-changed">
      What changed
    </h3>
    <p className={p}>
      Smaller quotes are easier to get right. They’re also easier to say no to, which has saved us
      from several projects nobody needed.
    </p>
    <section
      aria-label="Quoted and actual hours by project"
      className="my-6 w-full overflow-x-auto outline-none focus-visible:ring-2 focus-visible:ring-ring"
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scroll container needs a tab stop to scroll by keyboard
      tabIndex={0}
    >
      <table className="w-full">
        <thead>
          <tr>
            <th className={`${cell} font-semibold`}>Project</th>
            <th className={`${cell} text-right font-semibold`}>Quoted hours</th>
            <th className={`${cell} text-right font-semibold`}>Actual hours</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className={cell}>Halyard launch</td>
            <td className={`${cell} tabular-figures text-right`}>60–80</td>
            <td className={`${cell} tabular-figures text-right`}>74</td>
          </tr>
          <tr className="bg-muted">
            <td className={cell}>Lumen Labs site</td>
            <td className={`${cell} tabular-figures text-right`}>30–40</td>
            <td className={`${cell} tabular-figures text-right`}>38</td>
          </tr>
          <tr>
            <td className={cell}>Northwind redesign</td>
            <td className={`${cell} tabular-figures text-right`}>70–90</td>
            <td className={`${cell} tabular-figures text-right`}>62 so far</td>
          </tr>
        </tbody>
      </table>
    </section>
    <p className={p}>
      The range is what clients thank us for. It tells them what we don’t know yet.
    </p>
  </div>
);
