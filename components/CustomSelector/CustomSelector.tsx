"use client";
import { useState } from "react";
import css from "./CustomSelector.module.css";

interface Options {
  key: string;
  value: string;
}

interface CustomSelectorProps {
  options: Options[];
  onSelect: (value: string) => void;
}

const CustomSelector = ({ options, onSelect }: CustomSelectorProps) => {
  const [selectedItem, setSelectedItem] = useState<Options>();

  const [isOpen, setIsOpen] = useState(false);

  const showModal = () => {
    setIsOpen(true);
  };

  const hideModal = () => {
    setIsOpen(false);
  };

  return (
    <div className={css["customSelector"]}>
      <div onClick={showModal}>{selectedItem?.key || "Choose value"}</div>
      {isOpen && (
        <ul>
          {options.map((option) => {
            return (
              <li
                key={option.value}
                onClick={() => {
                  setSelectedItem(option);
                  hideModal();
                  onSelect(option.value);
                }}
              >
                {option.key}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default CustomSelector;
