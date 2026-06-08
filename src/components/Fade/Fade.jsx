import useFade from "../../features/portfolio/hooks/useFade";

export default function Fade({ children, delay = 0 }) {
  const [ref, visible] = useFade();

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(24px)",
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}
