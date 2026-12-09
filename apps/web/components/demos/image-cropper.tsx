import { FlipHorizontal2Icon, RotateCwIcon } from "lucide-react";
import {
  ImageCropper,
  ImageCropperFlip,
  ImageCropperGrid,
  ImageCropperHandle,
  ImageCropperImage,
  ImageCropperRotate,
  ImageCropperSelection,
  ImageCropperViewport,
} from "@/components/kit/image-cropper";

// An inline photo, so the demo needs no network: hills under a sun, in the brand colours.
const photo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><rect width="640" height="420" fill="#efedfe"/><circle cx="450" cy="140" r="54" fill="#fff"/><path d="M0 280 120 170l110 100 120-130 130 125 90-60 70 40v175H0z" fill="#c9c3ff"/><path d="M0 330l160-80 120 70 150-80 210 85v95H0z" fill="#8f85ff"/><path d="M0 380q160-35 320-10t320-5v55H0z" fill="#5b4cf0"/></svg>',
)}`;

const handles = ["nw", "n", "ne", "e", "se", "s", "sw", "w"] as const;

export function ImageCropperDemo() {
  return (
    <ImageCropper
      aria-label="Cover photo"
      src={photo}
      aspectRatio={16 / 9}
      minWidth={96}
      minHeight={54}
      className="max-w-sm"
    >
      <ImageCropperViewport>
        <ImageCropperImage alt="Hills under a pale sun" />
        <ImageCropperSelection>
          <ImageCropperGrid />
        </ImageCropperSelection>
        {handles.map((position) => (
          <ImageCropperHandle key={position} position={position} />
        ))}
      </ImageCropperViewport>
      <div className="flex gap-2">
        <ImageCropperRotate>
          <RotateCwIcon aria-hidden="true" />
          Rotate
        </ImageCropperRotate>
        <ImageCropperFlip>
          <FlipHorizontal2Icon aria-hidden="true" />
          Flip
        </ImageCropperFlip>
      </div>
    </ImageCropper>
  );
}
