import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/** Shared content column — 1120px per the Zyner teardown. */
const Container = ({ children, className }: ContainerProps) => (
  <div className={cn("mx-auto w-full max-w-[1120px] px-5 sm:px-8", className)}>
    {children}
  </div>
);

export default Container;
