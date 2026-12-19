export default {
  layout: "layouts/artikel.njk",
  permalink: (data) => `/artikel/${data.page.fileSlug}/`,
};
