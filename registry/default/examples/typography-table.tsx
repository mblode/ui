export const TypographyTable = () => (
  <section
    aria-label="The people's mood by treasury level"
    className="my-6 w-full overflow-x-auto outline-none focus-visible:ring-2 focus-visible:ring-ring"
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scroll container needs a tab stop to scroll by keyboard
    tabIndex={0}
  >
    <table className="w-full">
      <thead>
        <tr className="m-0 border-t p-0 even:bg-muted">
          <th className="border px-4 py-2 text-left font-bold [&[align=center]]:text-center [&[align=right]]:text-right">
            King&apos;s Treasury
          </th>
          <th className="border px-4 py-2 text-left font-bold [&[align=center]]:text-center [&[align=right]]:text-right">
            People&apos;s happiness
          </th>
        </tr>
      </thead>
      <tbody>
        <tr className="m-0 border-t p-0 even:bg-muted">
          <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
            Empty
          </td>
          <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
            Overflowing
          </td>
        </tr>
        <tr className="m-0 border-t p-0 even:bg-muted">
          <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
            Modest
          </td>
          <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
            Satisfied
          </td>
        </tr>
        <tr className="m-0 border-t p-0 even:bg-muted">
          <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
            Full
          </td>
          <td className="border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right">
            Ecstatic
          </td>
        </tr>
      </tbody>
    </table>
  </section>
);
