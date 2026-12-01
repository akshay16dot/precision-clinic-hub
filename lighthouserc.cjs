module.exports = {
  ci: {
    collect: {
      staticDistDir: "./dist",
      url: [
        "http://localhost/",
        "http://localhost/full-arch-implants-new-jersey/",
        "http://localhost/clinical-cases/",
      ],
      numberOfRuns: 1,
      settings: { onlyCategories: ["seo", "accessibility"] },
    },
    assert: {
      assertions: {
        "categories:seo": ["error", { minScore: 0.95 }],
        "categories:accessibility": ["warn", { minScore: 0.95 }],
      },
    },
  },
};
