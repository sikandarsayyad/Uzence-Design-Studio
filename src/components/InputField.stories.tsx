import type {Meta, StoryObj}
from "@storybook/react";
import InputField from "./InputField";
import {useState} from "react";

const meta: Meta<typeof InputField> = {
	title: "Components/InputField",
	component: InputField
};
export default meta;
type Story = StoryObj<typeof InputField>;

export const Default: Story = {
	render: () => {
		const [value, setValue] = useState("");
		return(< InputField label = "Name" placeholder = "Enter your name" value = {
			value
		}
		onChange = {
			(e) => setValue(e.target.value)
		} />);
	}
};

export const WithError: Story = {
	render: () => {
		const [value, setValue] = useState("");
		return(< InputField label = "Email" placeholder = "Enter your email" value = {
			value
		}
		onChange = {
			(e) => setValue(e.target.value)
		}
		error = "Invalid email" />);
	}
};
