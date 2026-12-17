import { render, screen, within } from "@testing-library/react";
import Footer from "../../../src/components/layout/Footer";

describe("Footer Component", () => {
  test("menampilkan identitas perusahaan", () => {
    render(<Footer />);

    const footer = screen.getByRole("contentinfo");
    const brand = footer.querySelector(".brand-name");

    expect(brand).toBeInTheDocument();
    expect(brand.textContent).toContain("MAHESA");
    expect(brand.textContent).toContain("MULTICO");
  });

  test("menampilkan deskripsi perusahaan", () => {
    render(<Footer />);

    expect(
      screen.getByText(/Connecting Indonesian craftsmanship/)
    ).toBeInTheDocument();
  });

  test("menampilkan copyright tahun berjalan", () => {
    render(<Footer />);

    expect(
      screen.getByText(
        new RegExp(`© ${new Date().getFullYear()} MAHESA MULTICO`)
      )
    ).toBeInTheDocument();
  });

  test("memiliki tautan kembali ke bagian home", () => {
    render(<Footer />);

    const footer = screen.getByRole("contentinfo");

    expect(
      within(footer).getByRole("link", { name: /BACK TO TOP/i })
    ).toHaveAttribute("href", "#home");
  });
});
