import { saveAs } from "file-saver";

export const exportToCSV = (data, fileName = "teachers") => {
    if (!data || data.length === 0) return;

    const headers = Object.keys(data[0]);

    const csvRows = [];

    csvRows.push(headers.join(","));

    data.forEach((item) => {
        const values = headers.map((header) => {
            const value = item[header];

            return `"${value ?? ""}"`;
        });

        csvRows.push(values.join(","));
    });

    const csvString = csvRows.join("\n");

    const blob = new Blob([csvString], {
        type: "text/csv;charset=utf-8;",
    });

    saveAs(blob, `${fileName}.csv`);
};