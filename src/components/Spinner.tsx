import React from "react";

const Spinner = (): React.JSX.Element => (
  <div
    className="flex flex-col items-center justify-center py-24 gap-4"
    role="status"
    aria-label="Loading"
  >
    <div className="relative h-14 w-14">
      <div className="absolute inset-0 rounded-full border-4 border-yellow/25" />
      <div className="absolute inset-0 animate-spin rounded-full border-4 border-yellow border-t-transparent" />
    </div>
    <p className="text-xs font-semibold uppercase tracking-widest text-gray">
      Preparing fresh dishes...
    </p>
  </div>
);

export default Spinner;
