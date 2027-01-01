/** Build: npx tailwindcss@3 -i assets/tailwind.src.css -o assets/tailwind.css --minify */
module.exports = {
  content: ["./*.html", "./assets/app.js", "./assets/pages/*.js"],
  theme: {
    extend: {
      colors: {
        ink: "#1a241d",
        paper: "#f4f1ea",
        cream: "#faf8f3",
        mist: "#e8efe8",
        navy: "#162a22",
        navy2: "#1f3a2f",
        kraft: "#c69c6d",
        kraftlt: "#ede2d0",
        kraftdk: "#7a5430",
        gold: "#d8b78a",
        mat: "#162a22",
        sage: "#1e4d38",
        sagelt: "#e8efe8",
        taupe: "#c69c6d",
        leaf: "#2d6a4f",
        stamp: "#1e4d38"
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", '"Noto Serif SC"', "serif"],
        sans: ['"Plus Jakarta Sans"', '"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', "system-ui", "sans-serif"]
      }
    }
  }
};
