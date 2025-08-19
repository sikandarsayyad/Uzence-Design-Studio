import {render, screen} from "@testing-library/react";
import DataTable from "./DataTable";

const columns = [
	{
		key: "id",
		label: "ID"
	}, {
		key: "name",
		label: "Name"
	},
];
const data = [{
		id: 1,
		name: "Sikandar"
	}];

describe("DataTable", () => {
	it("renders table headers", () => {
		render(< DataTable columns = {
			columns
		} data = {
			data
		} />);
		expect(screen.getByText("ID")).toBeInTheDocument();
		expect(screen.getByText("Name")).toBeInTheDocument();
	});

	it("renders table data", () => {
		render(< DataTable columns = {
			columns
		} data = {
			data
		} />);
		expect(screen.getByText("Sikandar")).toBeInTheDocument();
	});
});
