/**
 * Subtle five-line staff rule used as a section divider on the home page.
 * A quiet nod to the artwork's staff lines; decorative only (aria-hidden).
 */
export default function StaffDivider() {
  return (
    <div className="staff-divider" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}
