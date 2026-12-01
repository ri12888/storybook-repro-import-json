import preview from "../../.storybook/preview";

import { Page } from "./Page";

const meta = preview.meta({
  title: "Example/Broken",
  component: Page,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
});

export const Broken = meta.story();
