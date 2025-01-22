import React from "react";

const Spinner = (): React.JSX.Element => (
  <div className="flex items-center justify-center py-20" role="status" aria-label="Loading">
    <div className="h-16 w-16 animate-spin rounded-full border-4 border-yellow border-t-transparent" />
  </div>
);

export default Spinner;
