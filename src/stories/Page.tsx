import React from "react";

import pkgJSON from "../../package.json" with { type: "json" };

export const Page: React.FC = () => {
  return JSON.stringify(pkgJSON);
};
