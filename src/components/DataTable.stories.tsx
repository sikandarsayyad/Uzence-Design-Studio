import type {Meta, StoryObj}
from "@storybook/react";
import DataTable from "./DataTable";

const meta: Meta<typeof DataTable> = {
	title: "Components/DataTable",
	component: DataTable
};
export default meta;
type Story = StoryObj<typeof DataTable>;

const columns = [
	{
		key: "id",
		label: "ID"
	}, {
		key: "name",
		label: "Name"
	}, {
		key: "email",
		label: "Email"
	},
];

const data = [
	{
		id: 1,
		name: "Sikandar",
		email: "sikandar@test.com"
	}, {
		id: 2,
		name: "Shifna",
		email: "shifna@test.com"
	},
];

export const Default: Story = {
	render: () => <DataTable columns={columns} data={data} />
};
