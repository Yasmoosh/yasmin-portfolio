import { useEffect, useState } from "react";

// Pages are built ahead of time, so the year is refreshed in the browser.
export function Copyright() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span dir="ltr">© {year} Yasmin Greenholts</span>;
}
