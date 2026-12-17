import { renderHook, act, waitFor } from "@testing-library/react";
import useInquiryForm from "../../src/hooks/useInquiryForm";

describe("useInquiryForm Hook", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test("memiliki nilai form awal yang benar", () => {
    const { result } = renderHook(() => useInquiryForm());

    expect(result.current.form).toEqual({
      type: "International Buyer",
      name: "",
      company: "",
      country: "",
      email: "",
      requirement: "",
      message: ""
    });

    expect(result.current.sending).toBe(false);
    expect(result.current.sent).toBe(false);
    expect(result.current.formError).toBe("");
  });

  test("memperbarui nilai form", () => {
    const { result } = renderHook(() => useInquiryForm());

    act(() => {
      result.current.update({
        target: {
          name: "name",
          value: "John Doe"
        }
      });
    });

    expect(result.current.form.name).toBe("John Doe");
  });

  test("mengirim inquiry dengan berhasil", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        status: "success",
        message: "Inquiry berhasil dikirim"
      })
    });

    const { result } = renderHook(() => useInquiryForm());

    act(() => {
      result.current.setForm(old => ({
        ...old,
        name: "John Doe",
        email: "john@example.com"
      }));
    });

    const event = {
      preventDefault: jest.fn()
    };

    await act(async () => {
      await result.current.submitInquiry(event);
    });

    expect(event.preventDefault).toHaveBeenCalled();
    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:5000/api/public/inquiries",
      expect.objectContaining({
        method: "POST"
      })
    );

    expect(result.current.sent).toBe(true);
    expect(result.current.sending).toBe(false);
    expect(result.current.form.name).toBe("");
  });

  test("menangani kegagalan pengiriman inquiry", async () => {
    global.fetch.mockResolvedValue({
      ok: false,
      json: async () => ({
        status: "error",
        message: "Gagal mengirim inquiry"
      })
    });

    const { result } = renderHook(() => useInquiryForm());

    await act(async () => {
      await result.current.submitInquiry({
        preventDefault: jest.fn()
      });
    });

    expect(result.current.sent).toBe(false);
    expect(result.current.formError).toBe("Gagal mengirim inquiry");
    expect(result.current.sending).toBe(false);
  });

  test("menangani network error", async () => {
    global.fetch.mockRejectedValue(
      new Error("Network Error")
    );

    const { result } = renderHook(() => useInquiryForm());

    await act(async () => {
      await result.current.submitInquiry({
        preventDefault: jest.fn()
      });
    });

    expect(result.current.formError).toBe("Network Error");
    expect(result.current.sending).toBe(false);
  });
});
