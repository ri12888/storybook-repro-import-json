import React from "react";

import pkgJSON from "../../package.json";

export const Page: React.FC = () => {
  return JSON.stringify(pkgJSON);
};
