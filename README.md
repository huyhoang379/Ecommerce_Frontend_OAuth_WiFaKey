This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Environment Configuration

Before running the application, you need to create a `.env.local` file in the root directory with the following configuration:

```env
# Backend API Configuration
NEXT_PUBLIC_BASE_URL=http://localhost:3001
NEXT_PUBLIC_AUTH_SERVICE_URL=http://localhost:8001

# OAuth2 Configuration
NEXT_PUBLIC_OAUTH_CLIENT_ID=<client_id_đăng_ký_với_auth_service>
```

**Important Notes:**
- `NEXT_PUBLIC_BASE_URL` phải trỏ đến **Auth Service Frontend** (ví dụ port `3001`).
- `NEXT_PUBLIC_AUTH_SERVICE_URL` phải trỏ đến **Ecommerce Backend Server** (thường là port `8001`).
- `NEXT_PUBLIC_OAUTH_CLIENT_ID` phải là Client ID đã được đăng ký hợp lệ với `Auth_Service`.
- Port của các ứng dụng Frontend (như `3000` hoặc `3001`) phụ thuộc vào **thứ tự chạy dự án**. Ví dụ: Nếu chạy Ecommerce Frontend trước `Auth_Dev_Portal`, Ecommerce sẽ nhận port `3000` (và Auth_Dev_Portal là `3001`). Hãy kiểm tra port thực tế để cập nhật lại các callback URL. Tốt nhất là chạy Ecommerce trước để tránh xung đột port.
- Đảm bảo các URL cấu hình trỏ đúng server để tránh lỗi API và quá trình OAuth login.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
