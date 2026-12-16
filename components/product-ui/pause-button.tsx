import { PauseIcon, PlayIcon } from "@hugeicons/core-free-icons";
import { Icon } from "./atoms";
import { cx } from "./cx";
import ui from "./product-ui.module.css";

export function PauseButton({
  paused,
  onToggle,
  dark = false,
  className,
}: {
  paused: boolean;
  onToggle: () => void;
  dark?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={cx(ui.pauseButton, dark && ui.pauseButtonDark, className)}
      onClick={onToggle}
      aria-label={paused ? "Play animation" : "Pause animation"}
      title={paused ? "Play animation" : "Pause animation"}
    >
      <Icon icon={paused ? PlayIcon : PauseIcon} size={13} />
    </button>
  );
}
