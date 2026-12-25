import { Slider } from "@/registry/default/ui/slider";

export const SliderDemo = () => (
  <Slider
    aria-label="Volume"
    className="mx-auto w-full max-w-xs"
    defaultValue={[75]}
    max={100}
    step={1}
  />
);
