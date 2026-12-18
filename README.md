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

## Publish on GitHub Pages

1. Upload the source including `.github/workflows/deploy.yml` and `vite.config.js` to the `main` (or `master`) branch of `hoang-1205/Cal-Frontend-Coppy`.
2. In the repository, open Settings → Pages → Build and deployment → Source and select **GitHub Actions**.
3. Open Actions → Deploy to GitHub Pages → Run workflow (or push another commit).
4. Wait for both build and deploy jobs to succeed, then open https://hoang-1205.github.io/Cal-Frontend-Coppy/.

Do not publish the root source directory using “Deploy from a branch”: its index.html references JSX that needs Vite compilation. The workflow publishes only `dist` and applies the repository base path. There is no need to commit node_modules or dist.

Local production check: `npm run build`, then `npm run preview` and visit http://localhost:4173/Cal-Frontend-Coppy/.
