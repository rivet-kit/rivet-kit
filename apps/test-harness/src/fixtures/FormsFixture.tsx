import React, { useState } from "react";
import {
  InputText,
  InputNumber,
  Select,
  MultiSelect,
  Checkbox,
  RadioButton,
  ToggleSwitch,
  Slider,
  Password,
} from "@rivet-kit/react";

export const FormsFixture: React.FC = () => {
  const [text, setText] = useState("");
  const [num, setNum] = useState<number | undefined>(42);
  const [selectedCity, setSelectedCity] = useState("ny");
  const [selectedSkills, setSelectedSkills] = useState(["react"]);
  const [checked, setChecked] = useState(true);
  const [radio, setRadio] = useState("opt1");
  const [toggle, setToggle] = useState(false);
  const [sliderVal, setSliderVal] = useState(50);
  const [pwd, setPwd] = useState("");

  const cityOptions = [
    { label: "New York", value: "ny" },
    { label: "Berlin", value: "berlin" },
    { label: "Tokyo", value: "tokyo" },
  ];

  const skillOptions = [
    { label: "React", value: "react" },
    { label: "Vue", value: "vue" },
    { label: "TypeScript", value: "ts" },
  ];

  return (
    <div id="fixture-forms" className="flex flex-col gap-8 p-6 max-w-xl">
      <h2 className="text-2xl font-bold">Forms Fixture</h2>

      <section className="flex flex-col gap-4">
        <div>
          <label htmlFor="input-text-id" className="block text-sm font-semibold mb-1">
            Text Input
          </label>
          <InputText
            id="input-text-id"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type here..."
            data-testid="input-text"
          />
        </div>

        <div>
          <label htmlFor="input-number-id" className="block text-sm font-semibold mb-1">
            Input Number
          </label>
          <InputNumber
            id="input-number-id"
            value={num}
            onChange={(val) => setNum(val)}
            data-testid="input-number"
          />
        </div>

        <div>
          <label htmlFor="input-password-id" className="block text-sm font-semibold mb-1">
            Password
          </label>
          <Password
            id="input-password-id"
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
            data-testid="input-password"
          />
        </div>

        <div>
          <label htmlFor="select-city" className="block text-sm font-semibold mb-1">
            Select
          </label>
          <Select
            id="select-city"
            aria-label="Select City"
            value={selectedCity}
            onChange={(val) => setSelectedCity(String(val))}
            options={cityOptions}
            data-testid="select-city"
          />
        </div>

        <div>
          <label htmlFor="multiselect-skills" className="block text-sm font-semibold mb-1">
            MultiSelect
          </label>
          <MultiSelect
            id="multiselect-skills"
            aria-label="MultiSelect Skills"
            value={selectedSkills}
            onChange={(val) => setSelectedSkills(val)}
            options={skillOptions}
            data-testid="multiselect-skills"
          />
        </div>

        <div className="flex items-center gap-6 mt-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={checked}
              onChange={(checkedVal) => setChecked(checkedVal)}
              data-testid="checkbox-terms"
            />
            <span className="text-sm">Accept terms</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <ToggleSwitch
              checked={toggle}
              onChange={(val) => setToggle(val)}
              data-testid="toggle-notifications"
            />
            <span className="text-sm">Notifications</span>
          </label>
        </div>

        <div className="flex gap-4 mt-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <RadioButton
              checked={radio === "opt1"}
              onChange={() => setRadio("opt1")}
              data-testid="radio-opt1"
            />
            <span className="text-sm">Option A</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <RadioButton
              checked={radio === "opt2"}
              onChange={() => setRadio("opt2")}
              data-testid="radio-opt2"
            />
            <span className="text-sm">Option B</span>
          </label>
        </div>

        <div className="mt-2">
          <label htmlFor="slider-volume" className="block text-sm font-semibold mb-2">
            Slider ({sliderVal}%)
          </label>
          <Slider
            id="slider-volume"
            aria-label={`Volume: ${sliderVal}%`}
            value={sliderVal}
            onChange={(val) => setSliderVal(Number(val))}
            data-testid="slider-volume"
          />
        </div>
      </section>
    </div>
  );
};
