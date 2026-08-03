import "./DataTable.css";

function DataTable({
    columns,
    data,
    onClickListItem
}) {
    return (
        <table className="table">
            <thead>
                <tr>
                    {columns.map((column) => (
                        <th key={column.accessor}>
                            {column.header}
                        </th>

                    ))}
                </tr>
            </thead>
            <tbody>
                {data.map((row) => (
                    <tr 
                    onClick={()=>onClickListItem?.(row)} 
                    key={row.id}>
                        {columns.map((column) => (
                            <td key={column.accessor}>
                                {column.render
                                    ? column.render(row)
                                    : row[column.accessor]}

                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default DataTable;