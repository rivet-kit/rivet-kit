import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import Image from "../../components/Image.vue";

describe("Image.vue", () => {
  it("renders basic image without preview", () => {
    const wrapper = mount(Image, {
      props: {
        src: "https://example.com/photo.jpg",
        alt: "Sample photo",
        width: 200,
        height: 150,
      },
    });

    const img = wrapper.find("img.hf-image__img");
    expect(img.exists()).toBe(true);
    expect(img.attributes("src")).toBe("https://example.com/photo.jpg");
    expect(img.attributes("alt")).toBe("Sample photo");
    expect(wrapper.find(".hf-image__preview-mask").exists()).toBe(false);
  });

  it("handles preview click to open and close lightbox mask", async () => {
    const wrapper = mount(Image, {
      props: {
        src: "https://example.com/photo.jpg",
        alt: "Sample photo",
        preview: true,
      },
    });

    expect(wrapper.classes()).toContain("hf-image--previewable");
    expect(wrapper.find(".hf-image__preview-mask").exists()).toBe(false);

    // Click image to open preview
    await wrapper.find("img.hf-image__img").trigger("click");
    expect(wrapper.find(".hf-image__preview-mask").exists()).toBe(true);
    expect(wrapper.find(".hf-image__preview-img").attributes("src")).toBe(
      "https://example.com/photo.jpg",
    );

    // Click mask to close preview
    await wrapper.find(".hf-image__preview-mask").trigger("click");
    expect(wrapper.find(".hf-image__preview-mask").exists()).toBe(false);
  });
});
