export default async function(eleventyConfig) {
	// Configure Eleventy
  export const config {
    dir: {
      input: "_src",
      output: "_site",
      includes: "_include",
    },
    markdownTemplateEngine: "njk",
  }
  eleventyConfig.addPassthroughCopy("_src/css")

};




