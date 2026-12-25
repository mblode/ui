export const TypographyTable = () => (
  <section
    aria-label="Quoted hours by project"
    className="my-6 w-full overflow-x-auto outline-none focus-visible:ring-2 focus-visible:ring-ring"
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scroll container needs a tab stop to scroll by keyboard
    tabIndex={0}
  >
    <table className="w-full">
      <thead>
        <tr className="m-0 border-t p-0 even:bg-muted">
          <th className="border px-4 py-2 text-left font-bold [&[align=center]]:text-center [&[align=right]]:text-right">
            Project
          </th>
          <th className="border px-4 py-2 text-left font-bold [&[align=center]]:text-center [&[align=right]]:text-right">
            Quoted hours
          </th>
        </tr>
      </thead>
      <tbody>
        <tr className="m-0 border-t p-0 even:bg-muted">
          <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
            Halyard launch
          </td>
          <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
            60–80
          </td>
        </tr>
        <tr className="m-0 border-t p-0 even:bg-muted">
          <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
            Lumen Labs site
          </td>
          <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
            30–40
          </td>
        </tr>
        <tr className="m-0 border-t p-0 even:bg-muted">
          <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
            Northwind redesign
          </td>
          <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
            70–90
          </td>
        </tr>
      </tbody>
    </table>
  </section>
);
