import { render, screen, fireEvent } from "@testing-library/react";
import ContentForm from "../../../../src/pages/admin/components/ContentForm";

jest.mock(
  "../../../../src/pages/admin/components/ImageUploader",
  () => ({
    __esModule: true,
    default: (props) =>
      require("react").createElement("input", {
        "aria-label": "Image URL",
        value: props.value,
        disabled: props.disabled,
        onChange: (event) => props.onChange(event.target.value),
      }),
  })
);

const config = {
  fields: [
    { name: "title", label: "Title", type: "text", required: true },
    { name: "description", label: "Description", type: "textarea" },
    { name: "price", label: "Price", type: "number" },
    { name: "is_active", label: "Status", type: "status" },
    { name: "image", label: "Image", type: "image" },
  ],
};

const defaultProps = {
  config,
  form: {
    title: "Test Title",
    description: "Test Description",
    price: 100,
    is_active: 1,
    image: "",
  },
  editing: false,
  saving: false,
  uploading: false,
  onChange: jest.fn(),
  onUploadingChange: jest.fn(),
  onClose: jest.fn(),
  onSubmit: jest.fn((event) => event.preventDefault()),
};

describe("ContentForm", () => {
  beforeEach(() => jest.clearAllMocks());

  test("menampilkan form untuk membuat konten", () => {
    render(<ContentForm {...defaultProps} />);

    expect(screen.getByText("Create Content")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Test Title")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Test Description")).toBeInTheDocument();
    expect(screen.getByDisplayValue("100")).toBeInTheDocument();
    expect(screen.getByText("Save Content")).toBeInTheDocument();
  });

  test("menampilkan judul Edit Content ketika editing aktif", () => {
    render(<ContentForm {...defaultProps} editing />);

    expect(screen.getByText("Edit Content")).toBeInTheDocument();
  });

  test("memanggil onChange ketika input teks berubah", () => {
    render(<ContentForm {...defaultProps} />);

    fireEvent.change(screen.getByDisplayValue("Test Title"), {
      target: { value: "Updated Title" },
    });

    expect(defaultProps.onChange).toHaveBeenCalledWith(
      "title",
      "Updated Title"
    );
  });

  test("mengirim nilai textarea melalui onChange", () => {
    render(<ContentForm {...defaultProps} />);

    fireEvent.change(screen.getByDisplayValue("Test Description"), {
      target: { value: "Updated Description" },
    });

    expect(defaultProps.onChange).toHaveBeenCalledWith(
      "description",
      "Updated Description"
    );
  });

  test("mengubah nilai number menjadi angka", () => {
    render(<ContentForm {...defaultProps} />);

    fireEvent.change(screen.getByDisplayValue("100"), {
      target: { value: "250" },
    });

    expect(defaultProps.onChange).toHaveBeenCalledWith("price", 250);
  });

  test("mengubah status menjadi angka", () => {
    render(<ContentForm {...defaultProps} />);

    fireEvent.change(screen.getByDisplayValue("Active"), {
      target: { value: "0" },
    });

    expect(defaultProps.onChange).toHaveBeenCalledWith("is_active", 0);
  });

  test("mengirim perubahan image melalui onChange", () => {
    render(<ContentForm {...defaultProps} />);

    fireEvent.change(screen.getByLabelText("Image URL"), {
      target: { value: "/uploads/test.webp" },
    });

    expect(defaultProps.onChange).toHaveBeenCalledWith(
      "image",
      "/uploads/test.webp"
    );
  });

  test("memanggil onSubmit ketika form dikirim", () => {
    render(<ContentForm {...defaultProps} />);

    fireEvent.submit(document.querySelector("form"));

    expect(defaultProps.onSubmit).toHaveBeenCalled();
  });

  test("memanggil onClose dari tombol Tutup formulir", () => {
    render(<ContentForm {...defaultProps} />);

    fireEvent.click(screen.getByRole("button", { name: "Tutup formulir" }));

    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  test("memanggil onClose dari tombol Cancel", () => {
    render(<ContentForm {...defaultProps} />);

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));

    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  test("menampilkan Saving dan menonaktifkan tombol saat saving", () => {
    render(<ContentForm {...defaultProps} saving />);

    expect(screen.getByText("Saving...")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Tutup formulir" })
    ).toBeDisabled();
  });

  test("menampilkan Uploading dan menonaktifkan tombol saat uploading", () => {
    render(<ContentForm {...defaultProps} uploading />);

    expect(screen.getByText("Uploading...")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
  });
});
