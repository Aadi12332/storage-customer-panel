import { ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface CustomSelectProps {
  placeholder: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

export default function CustomSelect({
  placeholder,
  options,
  value,
  onChange,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        ref.current &&
        !ref.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex h-[52px] w-full items-center justify-between rounded-xl border border-[#D0D5DD] bg-white px-4 text-sm text-[#101828]"
      >
        <span
          className={
            value ? "text-[#101828]" : "text-[#667085]"
          }
        >
          {value || placeholder}
        </span>

        {open ? (
          <ChevronUp size={18} />
        ) : (
          <ChevronDown size={18} />
        )}
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-full rounded-2xl border border-[#D0D5DD] bg-white py-2 shadow-lg">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
              className="w-full px-4 py-3 text-left text-sm text-[#101828] transition-colors hover:bg-[#F9FAFB]"
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}