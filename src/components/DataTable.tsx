import React from "react";

interface Column {
	key: string;
	label: string;
}

interface DataTableProps {
	columns: Column[];
	data: Record < string,
	any > [];
}

const DataTable: React.FC<DataTableProps> = ({columns, data}) => {
	return(< div className = "overflow-x-auto border rounded-md" > <table className="min-w-full border-collapse"> < thead className = "bg-gray-100" > <tr> {
		columns.map((col) => (<th
                key={col.key}
                className="text-left px-4 py-2 border-b text-gray-700 font-medium"> {
			col.label
	} </th>
            ))}
          </tr> </thead> < tbody > {
		data.map(
		(row, idx) => (<tr key={idx} className="hover:bg-gray-50"> {
			columns.map((col) => (<td key={col.key} className="px-4 py-2 border-b"> {
				row[col.key]
			} </td>
              ))}
            </tr>))
		} </tbody>
      </table > </div>);
	};

	export default DataTable;
