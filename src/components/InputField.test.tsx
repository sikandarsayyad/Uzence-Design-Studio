import {render, screen, fireEvent} from "@testing-library/react";
import '@testing-library/jest-dom';
import InputField from "./InputField";
import { vi } from "vitest";

describe("InputField", () => {
	it("renders label and placeholder", () => {
		render(< InputField label = "Username" placeholder = "Enter username" value = "" onChange = {
			() => {}
		} />);
		expect(screen.getByText("Username")).toBeInTheDocument();
		expect(screen.getByPlaceholderText("Enter username")).toBeInTheDocument();
	});

	it("shows error message", () => {
		render(< InputField label = "Email" placeholder = "Enter email" value = "" onChange = {
			() => {}
		}
		error = "Invalid email" />);
		expect(screen.getByText("Invalid email")).toBeInTheDocument();
	});

	it("calls onChange when typing", () => {
		const handleChange = vi.fn();
		render(< InputField label = "Name" value = "" onChange = {
			handleChange
		}
		placeholder = "Enter name" />);
		fireEvent.change(screen.getByPlaceholderText("Enter name"), {
			target: {
				value: "Sikandar"
			}
		});
		expect(handleChange).toHaveBeenCalled();
	});
});
