import { render, screen, fireEvent } from "@testing-library/react";
import ContentTable from "../../../../src/pages/admin/components/ContentTable";

const config = {
  columns: ["title", "is_active", "is_visible", "description"],
};

describe("ContentTable", () => {
  const onEdit = jest.fn();
  const onDelete = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("menampilkan heading dan jumlah data", () => {
    render(
      <ContentTable
        config={config}
        rows={[{ id: 1, title: "Konten A" }]}
        loading={false}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    );

    expect(screen.getByText("Content List")).toBeInTheDocument();
    expect(screen.getByText("1 records")).toBeInTheDocument();
  });

  test("menampilkan indikator loading", () => {
    render(
      <ContentTable
        config={config}
        rows={[]}
        loading
        onEdit={onEdit}
        onDelete={onDelete}
      />
    );

    expect(screen.getByText("Loading content...")).toBeInTheDocument();
  });

  test("menampilkan pesan ketika data kosong", () => {
    render(
      <ContentTable
        config={config}
        rows={[]}
        loading={false}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    );

    expect(
      screen.getByText("Belum ada data. Klik Add New untuk menambahkan.")
    ).toBeInTheDocument();
  });

  test("menampilkan data konten", () => {
    render(
      <ContentTable
        config={config}
        rows={[
          {
            id: 1,
            title: "Mahesa Multico",
            is_active: 1,
            is_visible: 0,
            description: "Deskripsi konten",
          },
        ]}
        loading={false}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    );

    expect(screen.getByText("Mahesa Multico")).toBeInTheDocument();
    expect(screen.getByText("Deskripsi konten")).toBeInTheDocument();
  });

  test("menampilkan status Active untuk nilai 1 dan true", () => {
    const { container } = render(
      <ContentTable
        config={config}
        rows={[
          {
            id: 1,
            title: "Konten A",
            is_active: 1,
            is_visible: true,
            description: "Aktif",
          },
        ]}
        loading={false}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    );

    expect(container.querySelectorAll(".status-active")).toHaveLength(2);
    expect(screen.getAllByText("Active")).toHaveLength(2);
  });

  test("menampilkan status Inactive untuk nilai 0 dan false", () => {
    const { container } = render(
      <ContentTable
        config={config}
        rows={[
          {
            id: 1,
            title: "Konten A",
            is_active: 0,
            is_visible: false,
            description: "Tidak aktif",
          },
        ]}
        loading={false}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    );

    expect(container.querySelectorAll(".status-inactive")).toHaveLength(2);
    expect(screen.getAllByText("Inactive")).toHaveLength(2);
  });

  test("menampilkan tanda — untuk nilai yang kosong", () => {
    render(
      <ContentTable
        config={{ columns: ["title", "description"] }}
        rows={[{ id: 1, title: "Konten A", description: null }]}
        loading={false}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    );

    expect(screen.getByText("—")).toBeInTheDocument();
  });

  test("memanggil onEdit dengan data baris yang dipilih", () => {
    const item = {
      id: 1,
      title: "Konten A",
      is_active: 1,
      is_visible: 1,
      description: "Deskripsi",
    };

    render(
      <ContentTable
        config={config}
        rows={[item]}
        loading={false}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    );

    fireEvent.click(screen.getByTitle("Edit"));

    expect(onEdit).toHaveBeenCalledWith(item);
  });

  test("memanggil onDelete dengan data baris yang dipilih", () => {
    const item = {
      id: 2,
      title: "Konten B",
      is_active: 0,
      is_visible: 0,
      description: "Deskripsi",
    };

    render(
      <ContentTable
        config={config}
        rows={[item]}
        loading={false}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    );

    fireEvent.click(screen.getByTitle("Hapus"));

    expect(onDelete).toHaveBeenCalledWith(item);
  });

  test("mengubah nama kolom underscore menjadi spasi", () => {
    render(
      <ContentTable
        config={{ columns: ["created_at"] }}
        rows={[]}
        loading={false}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    );

    expect(screen.getByRole("columnheader", { name: "created at" }))
      .toBeInTheDocument();
  });
});
