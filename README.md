# Bechedaw

Bechedaw is a marketplace for buying and selling used things in Bangladesh. An admin checks every seller and every product, and buyers pay online with Stripe.

- **Live website:** https://bechedaw-client-ruddy.vercel.app
- **Live server:** https://bechedaw-server-lnfa.vercel.app

## Demo accounts

The password is `Test1234` for all of them.

| Role   | Email                 |
| ------ | --------------------- |
| Admin  | admin@bechedaw.test   |
| Seller | seller@bechedaw.test  |
| Buyer  | buyer@bechedaw.test   |

Payments use Stripe test mode, so no real money is used. Pay with the test card `4242 4242 4242 4242`, any future date and any 3 numbers.

## Features

**Buyers**

- Search products and filter them by category
- Pay online with Stripe
- See their orders, and mark an order as received
- Review the seller after the order arrives

**Sellers**

- Add products with a photo, edit them and delete them
- See their sales and mark orders as shipped

**Admin**

- Approve or reject new sellers and new products
- Block and unblock users
- See the total users, products, orders and sales, with a chart

## Technology

- Next.js, React and TypeScript
- Tailwind CSS and shadcn/ui
- Better Auth for login, with JWT tokens for the server
- MongoDB
- ImgBB for photos

## npm packages

`next`, `react`, `better-auth`, `@better-auth/mongo-adapter`, `mongodb`, `recharts`, `sonner`, `lucide-react`, `@base-ui/react`, `shadcn`, `tailwindcss`, `@vercel/functions`

## Run it on your computer

1. Start the Bechedaw server first.
2. Run `npm install`.
3. Make a `.env` file with these names and your own values:

   ```
   MONGODB_URI=
   DB_NAME=
   BETTER_AUTH_SECRET=
   BETTER_AUTH_URL=http://localhost:3000
   NEXT_PUBLIC_API_URL=http://localhost:5000
   IMGBB_API_KEY=
   ```

4. Run `npm run dev` and open http://localhost:3000
