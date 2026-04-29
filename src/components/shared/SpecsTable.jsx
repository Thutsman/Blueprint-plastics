import PropTypes from "prop-types";
import { Card, CardContent } from "@/components/ui/card";

/**
 * Simple specs table used on product detail pages.
 * @param {{ rows: { spec: string, value: string }[], title?: string }} props
 * @returns {JSX.Element}
 */
export function SpecsTable({ rows, title }) {
  if (!rows || rows.length === 0) {
    return null;
  }

  return (
    <Card className="border-blueprint-border">
      <CardContent className="p-0">
        {title ? (
          <div className="border-b border-blueprint-border px-6 py-4">
            <h2 className="text-lg font-semibold text-blueprint-navy">{title}</h2>
          </div>
        ) : null}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-blueprint-bg/80 text-xs uppercase tracking-wide text-blueprint-muted">
              <tr>
                <th scope="col" className="px-6 py-3 font-medium">
                  Spec
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Value
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.spec}
                  className="border-t border-blueprint-border odd:bg-white even:bg-blueprint-bg/40"
                >
                  <th
                    scope="row"
                    className="px-6 py-3 font-medium text-blueprint-navy"
                  >
                    {row.spec}
                  </th>
                  <td className="px-6 py-3 text-blueprint-muted">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

SpecsTable.propTypes = {
  rows: PropTypes.arrayOf(
    PropTypes.shape({
      spec: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
  title: PropTypes.string,
};
