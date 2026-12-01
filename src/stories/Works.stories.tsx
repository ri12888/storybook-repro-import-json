import preview from "../../.storybook/preview";

import { Page } from "./Works";

const meta = preview.meta({
  title: "Example/Works",
  component: Page,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "fullscreen",
  },
});

export const Works = meta.story();
