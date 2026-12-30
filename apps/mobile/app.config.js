// Use a project-scoped base path only for the public, anonymous Web preview.
module.exports = ({ config }) => process.env.NOURISH_PAGES_EXPORT === "1"
  ? {...config, experiments: {...config.experiments, baseUrl: "/Theo-Nourish"}, web: {...config.web, output: "single"}}
  : config;
