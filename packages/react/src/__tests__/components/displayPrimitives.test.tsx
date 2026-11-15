import { describe, it, expect, vi } from "vitest";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Badge } from "../../components/Badge";
import { PremiumBadge } from "../../components/PremiumBadge";
import { Card } from "../../components/Card";
import { Chip } from "../../components/Chip";
import { Avatar } from "../../components/Avatar";
import { Tag } from "../../components/Tag";
import { Divider } from "../../components/Divider";
import { ProgressBar } from "../../components/ProgressBar";
import { ProgressSpinner, Spinner } from "../../components/ProgressSpinner";
import { Skeleton } from "../../components/Skeleton";
import { Image } from "../../components/Image";
import { Carousel } from "../../components/Carousel";
import { StatsCard } from "../../components/StatsCard";
import { Message } from "../../components/Message";
import { InlineMessage } from "../../components/InlineMessage";

describe("React Display Primitives", () => {
  describe("Badge & PremiumBadge", () => {
    it("renders Badge with severity and size", () => {
      render(
        <>
          <Badge value="New" severity="warn" size="large" />
          <Badge value={10} severity="danger" />
          <Badge>Custom Badge</Badge>
          <Badge data-testid="empty-badge" />
          <Badge data-testid="custom-badge" className="custom-extra" severity={undefined} />
        </>,
      );
      const warnBadge = screen.getByText("New");
      expect(warnBadge.className).toBe("hf-badge rk-badge hf-badge--large hf-badge--warn");

      const dangerBadge = screen.getByText("10");
      expect(dangerBadge.className).toBe("hf-badge rk-badge hf-badge--danger");

      const customBadge = screen.getByText("Custom Badge");
      expect(customBadge.textContent).toBe("Custom Badge");
      expect(customBadge.className).toBe("hf-badge rk-badge hf-badge--info");

      const emptyBadge = screen.getByTestId("empty-badge");
      expect(emptyBadge.textContent).toBe("");
      expect(emptyBadge.className).toBe("hf-badge rk-badge hf-badge--info");

      const customClassBadge = screen.getByTestId("custom-badge");
      expect(customClassBadge.className).toBe("hf-badge rk-badge hf-badge--info custom-extra");
    });

    it("renders PremiumBadge states", () => {
      const { rerender } = render(<PremiumBadge isPremium={true} />);
      expect(screen.getByText("Premium")).toBeDefined();

      rerender(<PremiumBadge isPremium={false} />);
      expect(screen.queryByText("Premium")).toBeNull();
    });
  });

  describe("Card", () => {
    it("renders Card with header, subTitle, and footer", () => {
      render(
        <Card
          header={<div>Header Slot</div>}
          title="Card Title"
          subtitle="Card Subtitle"
          footer={<button>Action</button>}
        >
          <div>Main Content</div>
        </Card>,
      );
      expect(screen.getByText("Header Slot")).toBeDefined();
      expect(screen.getByText("Card Title")).toBeDefined();
      expect(screen.getByText("Card Subtitle")).toBeDefined();
      expect(screen.getByText("Main Content")).toBeDefined();
      expect(screen.getByText("Action")).toBeDefined();
    });
  });

  describe("Chip & Avatar", () => {
    it("handles Chip removable callback", () => {
      const handleRemove = vi.fn();
      render(
        <>
          <Chip label="Removable Chip" removable onRemove={handleRemove} icon="tag" />
          <Chip image="/user.png" label="Image Chip" />
          <Chip>
            <span>Child Label</span>
          </Chip>
        </>,
      );
      expect(screen.getByText("Removable Chip")).toBeDefined();
      expect(screen.getByText("Image Chip")).toBeDefined();
      expect(screen.getByText("Child Label")).toBeDefined();
      expect(document.querySelector(".hf-chip__image")).toBeDefined();

      const removeBtn = document.querySelector(".hf-chip__remove");
      expect(removeBtn).toBeDefined();
      if (removeBtn) {
        fireEvent.click(removeBtn);
        expect(handleRemove).toHaveBeenCalledTimes(1);
      }
    });

    it("renders Avatar with label or image", () => {
      render(
        <>
          <Avatar label="AB" size="large" shape="circle" />
          <Avatar image="/avatar.png" />
          <Avatar icon="pi pi-user" shape="square" size="xlarge" />
          <Avatar />
        </>,
      );
      expect(screen.getByText("AB")).toBeDefined();
      expect(screen.getByText("HF")).toBeDefined();
      const img = document.querySelector(".hf-avatar-image");
      expect(img?.getAttribute("src")).toBe("/avatar.png");
      expect(document.querySelector(".pi.pi-user")).toBeDefined();
    });
  });

  describe("Tag, Divider, ProgressBar, ProgressSpinner, Skeleton", () => {
    it("renders Tag with severity and rounded styles", () => {
      render(<Tag value="Completed" severity="success" rounded />);
      const tag = screen.getByText("Completed");
      expect(tag.className).toContain("hf-tag--success");
      expect(tag.className).toContain("hf-tag--rounded");
    });

    it("renders Divider with horizontal and vertical layouts", () => {
      const { container } = render(
        <>
          <Divider align="center" type="dashed" />
          <Divider layout="vertical" />
        </>,
      );
      expect(container.querySelectorAll(".rk-divider").length).toBe(2);
    });

    it("renders ProgressBar determinate and indeterminate modes", () => {
      const { rerender } = render(<ProgressBar value={40} showValue />);
      expect(screen.getByText("40%")).toBeDefined();

      rerender(<ProgressBar mode="indeterminate" />);
      expect(document.querySelector(".hf-progressbar--indeterminate")).toBeDefined();
    });

    it("renders ProgressSpinner and Spinner alias", () => {
      render(
        <>
          <ProgressSpinner size={48} className="my-spin" />
          <Spinner size={24} />
        </>,
      );
      const spinners = screen.getAllByRole("status");
      expect(spinners.length).toBe(2);
      expect(spinners[0].style.width).toBe("48px");
    });

    it("renders Skeleton with custom dimensions and shapes", () => {
      const { container } = render(
        <>
          <Skeleton width="100px" height="20px" shape="circle" />
          <Skeleton animation="none" />
        </>,
      );
      expect(container.querySelectorAll(".rk-skeleton").length).toBe(2);
    });
  });

  describe("Image & Carousel", () => {
    it("opens and closes Image preview modal", () => {
      render(<Image src="/pic.jpg" alt="Preview Image" preview />);
      const img = screen.getByAltText("Preview Image");
      fireEvent.click(img);

      // Modal open
      const previewBackdrop = document.querySelector(".hf-image__preview-mask");
      expect(previewBackdrop).toBeDefined();

      // Click to close
      if (previewBackdrop) {
        fireEvent.click(previewBackdrop);
      }
      expect(document.querySelector(".hf-image__preview-mask")).toBeNull();
    });

    it("does not open preview when preview prop is false", () => {
      render(<Image src="/pic.jpg" alt="No Preview" preview={false} />);
      const img = screen.getByAltText("No Preview");
      fireEvent.click(img);
      expect(document.querySelector(".hf-image__preview-mask")).toBeNull();
    });

    it("navigates Carousel items with next and prev buttons", () => {
      const slides = [
        { id: 1, text: "Slide 1" },
        { id: 2, text: "Slide 2" },
        { id: 3, text: "Slide 3" },
      ];
      render(<Carousel value={slides} itemTemplate={(s) => <div>{s.text}</div>} numVisible={1} />);
      expect(screen.getByText("Slide 1")).toBeDefined();

      const nextBtn = screen.getByText("›");
      const prevBtn = screen.getByText("‹");

      expect(prevBtn.hasAttribute("disabled")).toBe(true);
      expect(nextBtn.hasAttribute("disabled")).toBe(false);

      fireEvent.click(nextBtn);
      expect(prevBtn.hasAttribute("disabled")).toBe(false);

      fireEvent.click(nextBtn);
      expect(nextBtn.hasAttribute("disabled")).toBe(true);

      fireEvent.click(prevBtn);
      expect(nextBtn.hasAttribute("disabled")).toBe(false);
    });
  });

  describe("StatsCard, Message & InlineMessage", () => {
    it("renders StatsCard with colors and highlight", () => {
      render(
        <>
          <StatsCard label="Revenue" value="$100k" icon="dollar" color="green" highlight />
          <StatsCard label="Bounce Rate" value="45%" color="amber" />
          <StatsCard label="Errors" value="3" color="red" />
          <StatsCard label="Default" value="0" icon="   " color="default" />
        </>,
      );
      expect(screen.getByText("Revenue")).toBeDefined();
      expect(screen.getByText("$100k")).toBeDefined();
      expect(screen.getByText("Bounce Rate")).toBeDefined();
      expect(screen.getByText("45%")).toBeDefined();
      expect(screen.getByText("Errors")).toBeDefined();
      expect(screen.getByText("3")).toBeDefined();
      expect(screen.getByText("Default")).toBeDefined();
    });

    it("renders Message and InlineMessage severities", () => {
      render(
        <>
          <Message severity="error">Error happened</Message>
          <InlineMessage severity="info">Info note</InlineMessage>
          <InlineMessage severity="warn">Warn note</InlineMessage>
          <InlineMessage severity="success">Success note</InlineMessage>
          <InlineMessage severity="danger">Danger note</InlineMessage>
        </>,
      );
      expect(screen.getByText("Error happened")).toBeDefined();
      expect(screen.getByText("Info note")).toBeDefined();
      expect(screen.getByText("Warn note")).toBeDefined();
      expect(screen.getByText("Success note")).toBeDefined();
      expect(screen.getByText("Danger note")).toBeDefined();
    });
  });
});
