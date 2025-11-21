import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Home from "./page";

describe("Home Page", () => {
  it("Hello component renders correctly", () => {
    const { getByText } = render(<Home />);
    expect(getByText("Hello, World!")).toBeInTheDocument();
  });

  it("snapshot test", () => {
    const { container } = render(<Home />);

    expect(container).toMatchSnapshot();
  });
});
