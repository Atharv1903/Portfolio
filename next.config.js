const toHome = (section) => ({ source: `/${section}`, destination: `/#${section}`, permanent: false });

module.exports = {
  // The old site had one route per section. Keep those links working.
  async redirects() {
    return [
      ...["about", "skills", "projects", "experience", "contact"].map(toHome),
      { source: "/blogs", destination: "/", permanent: false },
    ];
  },
};
