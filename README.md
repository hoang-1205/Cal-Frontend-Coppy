# Calio – trang đặt lịch lấy cảm hứng từ Cal.com

React + Vite + SCSS Modules. Mỗi khu vực là một component, class đặt theo BEM.

## Chạy
```bash
npm install
npm run dev      # mở http://localhost:5173
npm run build    # bản production trong dist/
```

## Cấu trúc
- `src/styles/_variables.scss`: design tokens (màu, chữ, khoảng cách, bo góc, bóng, chuyển động, breakpoint)
- `src/styles/_mixins.scss`: mixin responsive (`respond-up`, `respond-down`, `mobile`, `tablet`, `desktop`), `container`, `card`, `hover-lift`...
- `src/hooks/useReveal.js`: hiệu ứng hiện dần khi cuộn (thêm `data-reveal` vào phần tử)
- `src/components/<Tên>/<Tên>.jsx` + `<Tên>.module.scss`: AnnouncementBar, Navbar, Hero, BookingWidget, LogoCloud, HowItWorks, Features, Benefits, CustomerStories, Pricing, Faq, Developers, CallToAction, Footer, cùng Button, Icon, SectionHeader dùng chung.

Breakpoint: điện thoại < 768px, máy tính bảng 768–1023px, máy tính ≥ 1024px.

## Publish on GitHub Pages (Deploy from a branch)

1. Run `npm run build:pages` after editing the source.
2. Upload or commit the complete `docs` directory (including `docs/assets`) to `main`.
3. Disable the old `Deploy to GitHub Pages` workflow in GitHub Actions to avoid conflicting deployments. The local workflow now supports manual runs only.
4. In Settings → Pages choose Deploy from a branch, branch `main`, folder `/docs`, then Save.
5. Visit https://hoang-1205.github.io/Cal-Frontend-Coppy/ after deployment completes.

Do not choose `/ (root)`: the root index.html is the development entry point. Rebuild and upload docs whenever the source changes. Keep package.json and scripts/pages-marker.mjs together for the build:pages command.
