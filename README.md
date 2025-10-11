# SoftBank Landing Page

Landing page hiện đại cho công ty công nghệ SoftBank được xây dựng với Next.js 14 và TailwindCSS.

## 🚀 Tính năng

- **Next.js 14 App Router**: Sử dụng App Router mới nhất
- **TailwindCSS**: Styling hiện đại và responsive
- **TypeScript**: Type safety cho toàn bộ dự án
- **Responsive Design**: Tối ưu cho mọi thiết bị
- **Smooth Scrolling**: Cuộn mượt giữa các section
- **Interactive Components**: Các component tương tác với animations
- **Contact Form**: Form liên hệ với validation
- **SEO Optimized**: Tối ưu cho search engines

## 📁 Cấu trúc dự án

```
src/
├── app/
│   ├── layout.tsx          # Root layout với Navigation
│   ├── page.tsx            # Trang chủ
│   └── globals.css         # Global styles
└── components/
    ├── Navigation.tsx      # Navigation bar
    ├── Hero.tsx           # Hero section
    ├── About.tsx          # About section
    ├── Projects.tsx       # Projects showcase
    ├── Vision.tsx         # Vision & Mission
    ├── Contact.tsx        # Contact form
    └── Footer.tsx         # Footer
```

## 🎨 Các Section

### 1. Hero Section
- Logo và branding
- Slogan chính
- Call-to-action buttons
- Background animations

### 2. About Section
- Thông tin công ty
- Tabs interactive (Giới thiệu, Năng lực, Giá trị)
- Statistics
- Mission statement

### 3. Projects Section
- 3 dự án IT tiêu biểu
- Hover effects
- Technology tags
- Project details

### 4. Vision Section
- Tầm nhìn và sứ mệnh
- Interactive tabs
- Goals 2025
- Core values

### 5. Contact Section
- Contact form với validation
- Company information
- Working hours
- Social media links

### 6. Footer
- Company links
- Newsletter signup
- Legal links
- Back to top button

## 🛠️ Cài đặt và chạy

### Yêu cầu hệ thống
- Node.js 18+ 
- npm hoặc yarn

### Cài đặt dependencies
```bash
npm install
```

### Chạy development server
```bash
npm run dev
```

### Build production
```bash
npm run build
```

### Preview production build
```bash
npm run start
```

## 🎯 Công nghệ sử dụng

- **Next.js 14**: React framework với App Router
- **TypeScript**: Type safety
- **TailwindCSS**: Utility-first CSS framework
- **React Hooks**: State management
- **CSS Animations**: Custom animations và transitions

## 📱 Responsive Design

Dự án được thiết kế responsive cho:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎨 Design System

### Colors
- Primary: Blue (#3B82F6)
- Secondary: Purple (#8B5CF6)
- Gray scale: Gray-50 to Gray-900
- White/Black for contrast

### Typography
- Font: Geist Sans (Google Fonts)
- Headings: Bold weights
- Body: Regular weights

### Spacing
- Consistent spacing với TailwindCSS utilities
- Responsive padding và margins

## 🔧 Tùy chỉnh

### Thay đổi content
1. Mở file component tương ứng trong `src/components/`
2. Cập nhật text, images, links
3. Lưu file và xem changes real-time

### Thay đổi styling
1. Sử dụng TailwindCSS classes
2. Thêm custom CSS trong `globals.css`
3. Tạo custom components nếu cần

### Thêm sections mới
1. Tạo component mới trong `src/components/`
2. Import và sử dụng trong `page.tsx`
3. Thêm navigation link nếu cần

## 📈 Performance

- **Lazy Loading**: Components được load khi cần
- **Optimized Images**: Sử dụng Next.js Image component
- **Minimal Dependencies**: Chỉ sử dụng dependencies cần thiết
- **Code Splitting**: Automatic với Next.js

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist folder
```

### Other platforms
- Build project: `npm run build`
- Serve static files từ `out` directory

## 📞 Support

Nếu có vấn đề hoặc câu hỏi, vui lòng:
1. Kiểm tra documentation
2. Tạo issue trên GitHub
3. Liên hệ team development

## 📄 License

MIT License - Xem file LICENSE để biết thêm chi tiết.

---

**SoftBank** - Đối tác công nghệ hàng đầu
