import TripCard from "./TripCard";
import { render } from "@testing-library/react";

describe("TripCard", () => {
  it("renders heading", () => {
    expect(TripCard);
  });

  it("should render passed title in h2 tag", () => {
    const passedTitle = "Goa Vacation";
    const expectedTitle = "Goa Vacation";

    const { container } = render(
      <TripCard
        title={passedTitle}
        id={""}
        destination={""}
        days={0}
        budget={0}
      />
    );

    const titleElement = container.querySelector("h2");
    expect(titleElement?.textContent).toEqual(expectedTitle);
  });

  it("should render passed destination in span tag", () => {
    const passedDestination = "Goa";
    const expectedDestination = "Goa";

    const { container } = render(
      <TripCard
        title=""
        id={""}
        destination={passedDestination}
        days={0}
        budget={0}
      />
    );

    const titleElement = container.querySelector("span.truncate");
    expect(titleElement?.textContent).toEqual(expectedDestination);
  });
});
