import { cn } from "@/lib";
import { X } from "lucide-react";

interface ModalHeadingProps {
  title: string;
  onClose: () => void;
  className?: string;
  iconStyle?: string;
  mainStyle?: string;
  titleStyle?: string;
}

export default function ModalHeading({
  title,
  onClose,
  className,
  iconStyle,
  mainStyle,
  titleStyle,
}: ModalHeadingProps) {
  return (
    <div className={cn("mb-11", mainStyle)}>
      <div
        className={cn(
          "bg-reds absolute flex flex-col items-center justify-center top-0 h-12 w-full left-0  text-white",
          className,
        )}
      >
        <h5
          className={cn(
            "text-lg font-medium leading-0 text-left",
            titleStyle,
          )}
        >
          {title}
        </h5>
        <X
          className={cn("absolute top-3 right-3 cursor-pointer", iconStyle)}
          onClick={onClose}
        />
      </div>
    </div>
  );
}
