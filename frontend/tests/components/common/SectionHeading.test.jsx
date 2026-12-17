import { render, screen } from "@testing-library/react";
import SectionHeading from "../../../src/components/common/SectionHeading";

describe("SectionHeading Component", () => {
  test("menampilkan judul", () => {
    render(<SectionHeading title="Our Services" />);

    expect(
      screen.getByRole("heading", { name: "Our Services" })
    ).toBeInTheDocument();
  });

  test("menampilkan eyebrow ketika diberikan", () => {
    render(
      <SectionHeading
        eyebrow="What We Do"
        title="Our Services"
      />
    );

    expect(screen.getByText("What We Do")).toBeInTheDocument();
  });

  test("menampilkan deskripsi ketika diberikan", () => {
    render(
      <SectionHeading
        title="Our Services"
        description="Our company provides various services."
      />
    );

    expect(
      screen.getByText("Our company provides various services.")
    ).toBeInTheDocument();
  });

  test("tidak menampilkan eyebrow jika tidak diberikan", () => {
    render(<SectionHeading title="Our Services" />);

    expect(screen.queryByText("What We Do")).not.toBeInTheDocument();
  });
});
