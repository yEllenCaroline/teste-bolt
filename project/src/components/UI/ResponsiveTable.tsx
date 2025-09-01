import React from 'react';
import { useBreakpoint } from '../../hooks/useBreakpoint';

interface Column {
  key: string;
  label: string;
  render?: (value: any, row: any) => React.ReactNode;
  hideOnMobile?: boolean;
  priority?: 'high' | 'medium' | 'low';
}

interface ResponsiveTableProps {
  data: any[];
  columns: Column[];
  className?: string;
  mobileCardView?: boolean;
}

export const ResponsiveTable: React.FC<ResponsiveTableProps> = ({
  data,
  columns,
  className = '',
  mobileCardView = true,
}) => {
  const { isMobile } = useBreakpoint();

  if (isMobile && mobileCardView) {
    return <MobileCardView data={data} columns={columns} className={className} />;
  }

  return <DesktopTableView data={data} columns={columns} className={className} />;
};

const DesktopTableView: React.FC<ResponsiveTableProps> = ({ data, columns, className }) => {
  const { isMobile } = useBreakpoint();

  // Filtrar colunas baseado na tela
  const visibleColumns = columns.filter(col => {
    if (isMobile && col.hideOnMobile) return false;
    return true;
  });

  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {visibleColumns.map((column) => (
              <th
                key={column.key}
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((row, index) => (
            <tr key={index} className="hover:bg-gray-50">
              {visibleColumns.map((column) => (
                <td key={column.key} className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                  {column.render ? column.render(row[column.key], row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const MobileCardView: React.FC<ResponsiveTableProps> = ({ data, columns, className }) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {data.map((row, index) => (
        <div
          key={index}
          className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
        >
          {columns
            .filter(col => col.priority === 'high' || !col.hideOnMobile)
            .map((column) => (
              <div key={column.key} className="flex justify-between items-start py-2 border-b border-gray-100 last:border-b-0">
                <dt className="text-sm font-medium text-gray-500 mr-4">
                  {column.label}:
                </dt>
                <dd className="text-sm text-gray-900 text-right">
                  {column.render ? column.render(row[column.key], row) : row[column.key]}
                </dd>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
};