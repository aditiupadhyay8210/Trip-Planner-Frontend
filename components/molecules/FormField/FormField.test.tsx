import { render } from "@testing-library/react";
import FormField from "./FormField";

describe("FormField", () => {
    const mockOnValueChange = jest.fn();

    beforeEach(() => {
        mockOnValueChange.mockClear();
    });

    it("should create", () => {
        expect(FormField).toBeTruthy();
    })

    describe("label", () => {
        it("renders the label correctly", () => {
            const passedValue = "Trip Title";
            const expectedValue = "Trip Title";

            const { container } = render(<FormField label={passedValue} onValueChange={mockOnValueChange} />);
            const labelElement = container.querySelector("label");

            expect(labelElement?.textContent).toEqual(expectedValue);
        });
    })
});
