module.exports = {
  source: ["tokens.generated.json"],
  platforms: {
    scss: {
      transformGroup: "scss",
      buildPath: "projects/ui/src/lib/theme/tokens/",
      files: [
        {
          destination: "_variables.scss",
          format: "scss/variables"
        }
      ]
    },
    ts: {
      transformGroup: "js",
      buildPath: "projects/ui/src/lib/theme/tokens/",
      files: [
        {
          destination: "tokens.ts",
          format: "javascript/es6"
        }
      ]
    },
    css: {
      transformGroup: "css",
      buildPath: "projects/ui/src/lib/theme/tokens/",
      files: [
        {
          destination: "variables.css",
          format: "css/variables"
        }
      ]
    }
  }
};
