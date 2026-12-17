import { render, screen, fireEvent } from "@testing-library/react";
import Header from "../../../src/components/layout/Header";

describe("Header Component", () => {
  test("menampilkan brand Mahesa Multico", () => {
    render(<Header active="home" />);

    expect(screen.getByText("MAHESA")).toBeInTheDocument();
    expect(screen.getByText("MULTICO")).toBeInTheDocument();
  });

  test("menampilkan navigasi utama", () => {
    render(<Header active="home" />);

    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("About")).toBeInTheDocument();
    expect(screen.getByText("Products")).toBeInTheDocument();
    expect(screen.getByText("Services")).toBeInTheDocument();
    expect(screen.getByText("Process")).toBeInTheDocument();
    expect(screen.getByText("Partnership")).toBeInTheDocument();
    expect(screen.getByText("Contact")).toBeInTheDocument();
  });

  test("membuka navigasi mobile ketika tombol diklik", () => {
    render(<Header active="home" />);

    const button = screen.getByRole("button", {
      name: "Toggle navigation"
    });

    fireEvent.click(button);

    expect(
      screen.getByRole("navigation").querySelector(".nav-links")
    ).toHaveClass("open");
  });

  test("menutup navigasi mobile setelah tautan dipilih", () => {
    render(<Header active="home" />);

    const button = screen.getByRole("button", {
      name: "Toggle navigation"
    });

    fireEvent.click(button);

    const navLinks = screen
      .getByRole("navigation")
      .querySelector(".nav-links");

    expect(navLinks).toHaveClass("open");

    fireEvent.click(screen.getByText("About"));

    expect(navLinks).not.toHaveClass("open");
  });
});
