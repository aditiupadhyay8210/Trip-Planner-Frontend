import { render, fireEvent } from "@testing-library/react";
import Input from "./Input";

describe("Input Component", () => {
    it("should create", () => {
        expect(Input);
    });

    describe("Placeholder", () => {
        it("renders the passed placeholder", () => {
            const passedPlaceholder = "Search here";
            const expectedPlaceholder = "Search here";

            const { container } = render(
                <Input placeholder={passedPlaceholder} value="" onValueChange={() => { }} />
            );

            const inputElement = container.querySelector("input");
            expect(inputElement?.placeholder).toEqual(expectedPlaceholder);
        });
    })

    describe("Type", () => {
        it("renders number input when type is passed as number", () => {
            const passedType = "number";
            const expectedType = "number";

            const { container } = render(
                <Input type={passedType} value="" onValueChange={() => { }} />
            );

            const inputElement = container.querySelector("input");
            expect(inputElement?.type).toEqual(expectedType);
        });

        it("renders email input when type is passed as email", () => {
            const passedType = "email";
            const expectedType = "email";

            const { container } = render(
                <Input type={passedType} value="" onValueChange={() => { }} />
            );

            const inputElement = container.querySelector("input");
            expect(inputElement?.type).toEqual(expectedType);
        });

        it("renders text input when type is passed as text", () => {
            const passedType = "text";
            const expectedType = "text";

            const { container } = render(
                <Input type={passedType} value="" onValueChange={() => { }} />
            );

            const inputElement = container.querySelector("input");
            expect(inputElement?.type).toEqual(expectedType);
        });

        it("renders text input when type is not passed", () => {
            const expectedType = "text";

            const { container } = render(
                <Input value="" onValueChange={() => { }} />
            );

            const inputElement = container.querySelector("input");
            expect(inputElement?.type).toEqual(expectedType);
        });

        it("renders tel input when type is passed as tel", () => {
            const passedType = "tel";
            const expectedType = "tel";

            const { container } = render(
                <Input type={passedType} value="" onValueChange={() => { }} />
            );

            const inputElement = container.querySelector("input");
            expect(inputElement?.type).toEqual(expectedType);
        });
    })

    describe("cssClasses", () => {
        it("renders custom css classes", () => {
            const passedCssClasses = "my-custom-class";
            const expectedCssClasses = "my-custom-class";

            const { container } = render(
                <Input cssClasses={passedCssClasses} value="" onValueChange={() => { }} />
            );

            const inputElement = container.querySelector("input");
            expect(inputElement?.className).toContain(expectedCssClasses);
        });
    })

    describe("hasError", () => {
        it("applies error border when hasError is true", () => {
            const expectedClass = "border-red-500";

            const { container } = render(
                <Input hasError value="" onValueChange={() => { }} />
            );

            const inputElement = container.querySelector("input");
            expect(inputElement?.className).toContain(expectedClass);
        });
    })

    describe("disabled", () => {

        it("renders disabled input when disabled prop is true", () => {
            const passedValue = true;
            const expectedValue = true;

            const { container } = render(
                <Input disabled={passedValue} value="" onValueChange={() => { }} />
            );

            const inputElement = container.querySelector("input");
            expect(inputElement?.disabled).toEqual(expectedValue);
        });
    })

    describe("readonly", () => {
        it("renders readonly input when readonly prop is true", () => {
            const passedValue = true;
            const expectedValue = true;

            const { container } = render(
                <Input readonly={passedValue} value="" onValueChange={() => { }} />
            );

            const inputElement = container.querySelector("input");
            expect(inputElement?.readOnly).toEqual(expectedValue);
        });
    })

    describe("value", () => {
        it("renders the initial value correctly", () => {
            const passedValue = "Hello";
            const expectedValue = "Hello";

            const { container } = render(
                <Input value={passedValue} onValueChange={() => { }} />
            );

            const inputElement = container.querySelector("input");
            expect(inputElement?.value).toEqual(expectedValue);
        });

        it("updates internal value when prop value changes", () => {
            const initialValue = "initial";
            const updatedValue = "updated";
            const { rerender, container } = render(
                <Input value="initial" onValueChange={() => { }} />
            );
            const inputElement = container.querySelector("input") as HTMLInputElement;
            expect(inputElement.value).toEqual(initialValue);

            rerender(<Input value={updatedValue} onValueChange={() => { }} />);
            expect(inputElement.value).toEqual(updatedValue);
        });
    })

    describe("onValueChange", () => {
        it("calls onValueChange when input changes with debounce", async () => {
            jest.useFakeTimers();
            const handleChange = jest.fn();
            const { container } = render(
                <Input value="" onValueChange={handleChange} allowDebounce />
            );
            const inputElement = container.querySelector("input") as HTMLInputElement;

            fireEvent.change(inputElement, { target: { value: "Test" } });

            expect(handleChange).not.toHaveBeenCalled();
            jest.advanceTimersByTime(300);
            expect(handleChange).toHaveBeenCalledWith("Test");

            jest.useRealTimers();
        });
    })

});
