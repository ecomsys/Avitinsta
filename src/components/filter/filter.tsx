import React, { useState } from "react";
import * as Slider from "@radix-ui/react-slider";

interface CheckboxProps {
  checked: boolean;
  onChange: () => void;
  label: string;
}

export interface FiltersValue {
  priceMin: number;
  priceMax: number;
  sizes: string[];
  brands: string[];
  categories: string[];
  conditions: string[];
}

export interface FilterOptions {
  sizes: string[];
  brands: string[];
  categories: string[];
  conditions: string[];
  priceMin?: number;
  priceMax?: number;
}

interface FilterProps {
  options: FilterOptions;
  values: FiltersValue;
  onChange?: (newValues: FiltersValue) => void;
}

const Filter: React.FC<FilterProps> = ({ options, values, onChange }) => {
  const [openSections, setOpenSections] = useState({
    price: true,
    sizes: true,
    brands: true,
    categories: true,
    conditions: false,
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const toggleArrayValue = (key: keyof FiltersValue, value: string) => {
    const current = values[key] as string[];
    const newArray = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onChange?.({ ...values, [key]: newArray });
  };

  const setPrice = (price: [number, number]) => {
    onChange?.({ ...values, priceMin: price[0], priceMax: price[1] });
  };

  const reset = () => {
    onChange?.({
      priceMin: options.priceMin ?? 1,
      priceMax: options.priceMax ?? 100000,
      sizes: [],
      brands: [],
      categories: [],
      conditions: [],
    });
  };

  return (
    <div className="w-full mb-60 md:mb-30 lg:mb-60">
      {/* ФИЛЬТР ЦЕНЫ */}
      <section className="mb-6 pb-4 border-b border-grayscale-100">
        <h3 className="font-medium ag-h3 text-brand-secondary mb-3 w-full flex justify-between">
          <span>Цена</span>
          <button
            type="button"
            onClick={() => toggleSection("price")}
            className={`transform transition-transform duration-200 ${
              openSections.price ? "rotate-0" : "rotate-180"
            }`}
          >
            <svg className="w-4 h-4 cursor-pointer">
              <use href={`${import.meta.env.BASE_URL}icons/symbol/sprite.svg#open`} />
            </svg>
          </button>
        </h3>

        {openSections.price && (
          <>
            <div className="pt-3 flex justify-between text-sm mb-8">
              <span className="border border-black py-2 px-4 text-brand-secondary ag-h6 font-medium">
                от {values.priceMin} ₽
              </span>
              <span className="border border-black py-2 px-4 text-brand-secondary ag-h6 font-medium">
                до {values.priceMax} ₽
              </span>
            </div>

            <Slider.Root
              min={options.priceMin ?? 1}
              max={options.priceMax ?? 100000}
              step={500}
              value={[values.priceMin, values.priceMax]}
              onValueChange={(v) => setPrice(v as [number, number])}
              className="relative flex items-center select-none touch-none w-full h-5"
            >
              <Slider.Track className="bg-grayscale-300 relative grow rounded-full h-[0.125rem]">
                <Slider.Range className="absolute bg-grayscale-300 rounded-full h-[0.125rem]" />
              </Slider.Track>
              <Slider.Thumb className="block w-4 h-4 bg-black rounded-full shadow cursor-pointer" />
              <Slider.Thumb className="block w-4 h-4 bg-black rounded-full shadow cursor-pointer" />
            </Slider.Root>
          </>
        )}
      </section>

      {/* ФИЛЬТР РАЗМЕРА */}
      <section className="mb-5 pb-4 border-b border-grayscale-100">
        <h3 className="font-medium ag-h3 text-brand-secondary leading-1 mb-3 w-full flex justify-between">
          <span>Размер</span>
          <button
            type="button"
            onClick={() => toggleSection("sizes")}
            className={`transform transition-transform duration-200 ${
              openSections.sizes ? "rotate-0" : "rotate-180"
            }`}
          >
            <svg className="w-4 h-4 cursor-pointer">
              <use href={`${import.meta.env.BASE_URL}icons/symbol/sprite.svg#open`} />
            </svg>
          </button>
        </h3>

        {/* Размеры */}
        {openSections.sizes && (
          <div
            className="grid gap-y-3 gap-x-6"
            style={{ gridTemplateColumns: "1fr auto" }}
          >
            {options.sizes.map((size, index) => (
              <Checkbox
                key={size}
                label={size}
                checked={values.sizes.includes(size)}
                onChange={() => toggleArrayValue("sizes", size)}
                className={
                  index % 2 === 0
                    ? "justify-start" // левая колонка
                    : "justify-between" // правая колонка
                }
              />
            ))}
          </div>
        )}
      </section>

      {/* ФИЛЬТР БРЕНДА */}
      <section className="mb-5 pb-4 border-b border-grayscale-100">
        <h3 className="font-medium ag-h3 text-brand-secondary leading-1 mb-3 w-full flex justify-between">
          <span>Бренд</span>
          <button
            type="button"
            onClick={() => toggleSection("brands")}
            className={`transform transition-transform duration-200 ${
              openSections.brands ? "rotate-0" : "rotate-180"
            }`}
          >
            <svg className="w-4 h-4 cursor-pointer">
              <use href={`${import.meta.env.BASE_URL}icons/symbol/sprite.svg#open`} />
            </svg>
          </button>
        </h3>
        {openSections.brands && (
          <div className="grid gap-1">
            {options.brands.map((brand) => (
              <Checkbox
                key={brand}
                label={brand}
                checked={values.brands.includes(brand)}
                onChange={() => toggleArrayValue("brands", brand)}
              />
            ))}
          </div>
        )}
      </section>

      {/* ФИЛЬТР КАТЕГОРИИ */}
      <section className="mb-5 pb-4 border-b border-grayscale-100">
        <h3 className="font-medium ag-h3 text-brand-secondary leading-1 mb-3 w-full flex justify-between">
          <span>Категория</span>
          <button
            type="button"
            onClick={() => toggleSection("categories")}
            className={`transform transition-transform duration-200 ${
              openSections.categories ? "rotate-0" : "rotate-180"
            }`}
          >
            <svg className="w-4 h-4 cursor-pointer">
              <use href={`${import.meta.env.BASE_URL}icons/symbol/sprite.svg#open`} />
            </svg>
          </button>
        </h3>
        {openSections.categories && (
          <div className="grid gap-1">
            {options.categories.map((category) => (
              <Checkbox
                key={category}
                label={category}
                checked={values.categories.includes(category)}
                onChange={() => toggleArrayValue("categories", category)}
              />
            ))}
          </div>
        )}
      </section>

      {/* ФИЛЬТР СОСТОЯНИЯ */}
      <section className="mb-5 pb-4 border-b border-grayscale-100">
        <h3 className="font-medium ag-h3 text-brand-secondary leading-1 mb-3 w-full flex justify-between">
          <span>Состояние</span>
          <button
            type="button"
            onClick={() => toggleSection("conditions")}
            className={`transform transition-transform duration-200 ${
              openSections.conditions ? "rotate-0" : "rotate-180"
            }`}
          >
            <svg className="w-4 h-4 cursor-pointer">
              <use href={`${import.meta.env.BASE_URL}icons/symbol/sprite.svg#open`} />
            </svg>
          </button>
        </h3>
        {openSections.conditions && (
          <div className="grid gap-1">
            {options.conditions.map((cond) => (
              <Checkbox
                key={cond}
                label={cond}
                checked={values.conditions.includes(cond)}
                onChange={() => toggleArrayValue("conditions", cond)}
              />
            ))}
          </div>
        )}
      </section>

      {/* КНОПКА СБРОСА */}
      <div className="flex flex-col gap-4 mt-4 pt-7.5 border-t border-grayscale-100">
        <button
          type="button"
          onClick={reset}
          className="w-full border border-brand-secondary text-center p-4 text-brand-secondary cursor-pointer hover:opacity-75"
        >
          Сбросить фильтры
        </button>
      </div>
    </div>
  );
};

export default Filter;

interface CheckboxProps {
  checked: boolean;
  onChange: () => void;
  label: string;
  className?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onChange,
  label,
  className,
}) => (

    <label
      className={`cursor-pointer inline-flex items-center gap-4 select-none ${
        className || ""
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="peer hidden"
      />
      <span className="cursor-pointer w-4.5 h-4.5 border border-black transition peer-checked:bg-black peer-checked:border-black" />
      <span className="text-brand-secondary font-regular text-lg">{label}</span>
    </label>

);
