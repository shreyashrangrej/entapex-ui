import { Slider, SliderValue } from "@/components/kit/slider";

export function SliderDemo() {
  return (
    <Slider defaultValue={40} thumbLabel="Volume" className="max-w-72">
      <div className="flex items-center justify-between font-medium text-sm">
        Volume
        <SliderValue />
      </div>
    </Slider>
  );
}
