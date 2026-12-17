import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Navbar from "../../../src/components/layout/Navbar";

describe("Navbar Component", () => {
  const renderNavbar = () =>
    render(
      <MemoryRouter initialEntries={["/#home"]}>
        <Navbar />
      </MemoryRouter>
    );

  test("menampilkan nama brand Mahesa Multico", () => {
    renderNavbar();

    expect(screen.getByText(/MAHESA/)).toBeInTheDocument();
    expect(screen.getByText(/MULTICO/)).toBeInTheDocument();
  });

  test("menampilkan seluruh navigasi utama", () => {
    renderNavbar();

    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("About Us")).toBeInTheDocument();
    expect(screen.getByText("Services")).toBeInTheDocument();
    expect(screen.getByText("Portfolio")).toBeInTheDocument();
    expect(screen.getByText("Contact Us")).toBeInTheDocument();
  });

  test("menampilkan menu mobile ketika tombol diklik", () => {
    renderNavbar();

    const button = screen.getByRole("button", { name: "Buka menu" });

    fireEvent.click(button);

    expect(
      screen.getByRole("button", { name: "Tutup menu" })
    ).toHaveAttribute("aria-expanded", "true");
  });

  test("menutup menu mobile setelah navigasi dipilih", () => {
    renderNavbar();

    fireEvent.click(screen.getByRole("button", { name: "Buka menu" }));

    const aboutLinks = screen.getAllByRole("link", { name: "About Us" });

    fireEvent.click(aboutLinks[aboutLinks.length - 1]);

    expect(
      screen.getByRole("button", { name: "Buka menu" })
    ).toHaveAttribute("aria-expanded", "false");
  });
});
