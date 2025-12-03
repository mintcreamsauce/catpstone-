This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

---

# Shop Starter — 3-Tier Fullstack Guide

## Architecture (3 계층)

- **Presentation (App Router / Components)**
  - `app/*`, `components/*`
- **Service Layer**
  - `lib/services/*` (`authService`, `productService`, `orderService`)
- **Repository Layer (Prisma)**
  - `lib/repositories/*` (`userRepo`, `productRepo`, `orderRepo`)
  - DB schema: `prisma/schema.prisma` (SQLite)

## Prerequisites

- Node.js 18+

## Setup & Run

```bash
# 1) Install deps (adds Prisma packages)
npm install

# 2) Generate Prisma Client
npm run db:generate

# 3) Create and migrate SQLite schema (prisma/dev.db)
npm run db:migrate

# 4) Seed products from data/products.json into DB
npm run db:seed

# 5) Start dev server
npm run dev
# open http://localhost:3000
```

환경변수 없이 동작하도록 SQLite 파일 경로는 `prisma/schema.prisma`에서 `url = "file:./dev.db"`로 고정되어 있습니다.

## Notes

- 인증 Cookie: `token` (JWT, httpOnly, secure in production)
- 기본 데이터: `data/products.json` → seed로 DB에 반영
- 기존 JSON 기반 모듈은 Prisma 도입 후 대체되었으며, 호환을 위해 일부 헬퍼는 유지되어 있을 수 있습니다.

# Production-ready features

## 입력 검증 (Zod)
- **적용 위치**: `POST /api/auth/signup`, `POST /api/auth/login`, `POST /api/orders`
- **스키마**: `lib/validation.ts`에서 정의
- **효과**: 잘못된 요청/타입을 조기에 차단, 명확한 에러 메시지 제공

## 주문 트랜잭션 + 재고 차감
- **구현**: `lib/services/orderService.ts`의 `create` 메서드
- **동작**:
  1. Prisma 트랜잭션 내에서 모든 상품 재고 확인
  2. 재고 부족 시 주문 실패 (rollback)
  3. 재고 차감 시 `updateMany`로 동시성 안전 보장 (`stock >= qty` 조건)
  4. 주문/주문항목 생성
- **효과**: 동시 주문 시 과판매(oversell) 방지, 데이터 정합성 보장

## 보안 강화
- **쿠키 옵션**:
  - 개발: `httpOnly: true`, `sameSite: 'lax'`
  - 운영: 위 옵션 + `secure: true` (HTTPS 전용)
  - 자동 적용: `process.env.NODE_ENV === 'production'`
- **JWT 시크릿**: 
  - 개발: `dev-secret` (기본값)
  - 운영: 환경변수 `JWT_SECRET` 설정 권장

## 타입 안전성
- **TypeScript strict mode**: 모든 코드에 명시적 타입 적용
- **ESLint**: `no-explicit-any` 규칙 준수
- **Zod**: 런타임 타입 검증으로 이중 보호

 # Database schema
 
 - **User**
   - id: String (PK, uuid)
   - email: String (unique)
   - name: String
   - passwordHash: String
   - createdAt: DateTime (default now)
 
 - **Product**
   - id: String (PK) — 시드에서 고정 ID 사용
   - name: String
   - price: Int (원 단위)
   - image: String
   - description: String
   - stock: Int
 
 - **Order**
   - id: String (PK, uuid)
   - userId: String (FK → User.id)
   - total: Int
   - createdAt: DateTime (default now)
 
 - **OrderItem**
   - id: String (PK, uuid)
   - orderId: String (FK → Order.id)
   - productId: String (FK → Product.id)
   - qty: Int
   - price: Int (주문 시점의 단가 스냅샷)
 
 - **관계**
   - User 1 - N Order
   - Order 1 - N OrderItem
   - Product 1 - N OrderItem
 - **인덱스/제약**
   - User.email unique
   - 각 테이블 PK 기본 인덱스
 
 # Feature structure
 
 - **Presentation (App Router)**
   - Pages
     - `/` 상품 목록
     - `/product/[id]` 상품 상세
     - `/cart` 장바구니
     - `/checkout` 결제/주문
     - `/signup` 회원가입
     - `/login` 로그인
     - `/orders` 주문 내역
   - Components: `components/*`
 
 - **API (Controllers)**
   - `POST /api/auth/signup` 회원가입
   - `POST /api/auth/login` 로그인(쿠키 발급)
   - `GET  /api/auth/me` 현재 사용자
   - `POST /api/auth/logout` 로그아웃(쿠키 삭제)
   - `GET  /api/products` 상품 목록
   - `GET  /api/orders` 내 주문 목록(인증 필요)
   - `POST /api/orders` 주문 생성(인증 필요)
 
 - **Service layer**
   - `authService` 사용자 가입/로그인 검증
   - `productService` 상품 조회
   - `orderService` 주문 목록/생성(유효성·합계 계산)
 
 - **Repository layer (Prisma)**
   - `userRepo` 사용자 CRUD/조회
   - `productRepo` 상품 조회
   - `orderRepo` 주문/주문항목 생성 및 조회
 
 # Menu-level permissions
 
 - **게스트(비로그인)**
   - 접근 허용: `/`, `/product/[id]`, `/cart`, `/signup`, `/login`
   - 제한/리다이렉트: `/checkout` 주문 시 로그인 필요, `/orders` 접근 시 로그인 유도
   - API 제한: `GET /api/products`만 접근 가능
 
 - **로그인 사용자**
   - 접근 허용: 모든 상기 페이지 + `/checkout`, `/orders`
   - API 허용: `GET/POST /api/orders`, `GET /api/products`, `GET/POST /api/auth/*`
 
 - **관리자(Admin) — 계획(미구현)**
   - 현재 스키마에는 `role` 컬럼이 없으며, 관리자 기능은 포함되어 있지 않습니다.
   - 향후 확장 시 제안:
     - User.role 추가(`USER`/`ADMIN`)
     - Admin 전용 메뉴: 상품 관리(등록/수정/재고), 주문 목록/상태 관리
     - API 보호: 관리자 전용 라우트 미들웨어
